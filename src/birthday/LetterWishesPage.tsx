import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, MailOpen, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import videoDuy from '../video/videoduy.mp4';
import videoHongPhuc from '../video/videohongphuc.mp4';
import videoLusy from '../video/videolusy.mp4';
import videoTri from '../video/videotri.mp4';
import {
  FourPointSparkle,
  PixelCake,
  PixelDaisyCorner,
  PixelHeart,
  PixelStar,
} from './PixelArt';
import { soundBox } from './musicBox';

type MediaId = 'duy' | 'phuc' | 'tri' | 'lusy';

interface VoiceItem {
  id: Exclude<MediaId, 'lusy'>;
  src: string;
  label: string;
  shortName: string;
  accentBg: string;
  waveBg: string;
  btnFrom: string;
  btnTo: string;
  activeColor: string;
  idleBar: string;
  tagColor: string;
  tagText: string;
}

const VOICE_ITEMS: VoiceItem[] = [
  {
    id: 'duy',
    src: videoDuy,
    label: 'Của Duy béo ( cốt Đạt )',
    shortName: 'Duy béo',
    accentBg: '#fff4e6',
    waveBg: '#fff9f0',
    btnFrom: '#ffb366',
    btnTo: '#ff8a3d',
    activeColor: '#ff7a29',
    idleBar: '#ffd8b8',
    tagColor: '#ffe7cc',
    tagText: '#8a3d00',
  },
  {
    id: 'phuc',
    src: videoHongPhuc,
    label: 'Của Hồng Phúc ( Bồ Duy )',
    shortName: 'Hồng Phúc',
    accentBg: '#fff0f6',
    waveBg: '#fff7fa',
    btnFrom: '#ff85b3',
    btnTo: '#ff4d88',
    activeColor: '#ff4d88',
    idleBar: '#ffc4da',
    tagColor: '#ffe0ec',
    tagText: '#8c1f48',
  },
  {
    id: 'tri',
    src: videoTri,
    label: 'cốt ai nấy hốt Đạt ( Thanh Trí ngu )',
    shortName: 'Thanh Trí',
    accentBg: '#f3edff',
    waveBg: '#f8f5ff',
    btnFrom: '#b388ff',
    btnTo: '#8c52ff',
    activeColor: '#8c52ff',
    idleBar: '#d9c6ff',
    tagColor: '#ebe0ff',
    tagText: '#4c2299',
  },
];

const WAVE_BARS = [
  0.35, 0.7, 0.92, 0.48, 0.85, 0.62, 0.4, 0.95,
  0.74, 0.56, 1.0, 0.66, 0.44, 0.88, 0.72, 0.5,
  0.86, 0.6, 0.94, 0.42, 0.78, 0.58,
];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

interface HiddenVoiceCardProps {
  item: VoiceItem;
  isActive: boolean;
  registerRef: (id: Exclude<MediaId, 'lusy'>, el: HTMLVideoElement | null) => void;
  onRequestPlay: (id: Exclude<MediaId, 'lusy'>) => void;
  onEndedOrPaused: (id: Exclude<MediaId, 'lusy'>) => void;
}

const HiddenVoiceCard: React.FC<HiddenVoiceCardProps> = ({
  item,
  isActive,
  registerRef,
  onRequestPlay,
  onEndedOrPaused,
}) => {
  const localRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const progress = useMemo(
    () => (duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0),
    [currentTime, duration]
  );

  const setRef = useCallback(
    (el: HTMLVideoElement | null) => {
      localRef.current = el;
      registerRef(item.id, el);
    },
    [item.id, registerRef]
  );

  const handleTogglePlay = useCallback(async () => {
    const el = localRef.current;
    if (!el) return;
    setErrorMsg(null);

    if (el.paused || el.ended) {
      if (el.ended) {
        el.currentTime = 0;
        setHasEnded(false);
      }
      onRequestPlay(item.id);
      try {
        await el.play();
      } catch {
        setErrorMsg('Không phát được voice, thử bấm lại nha!');
      }
    } else {
      el.pause();
    }
  }, [item.id, onRequestPlay]);

  const handleReplay = useCallback(async () => {
    const el = localRef.current;
    if (!el) return;
    soundBox.click();
    setErrorMsg(null);
    el.currentTime = 0;
    setCurrentTime(0);
    setHasEnded(false);
    onRequestPlay(item.id);
    try {
      await el.play();
    } catch {
      setErrorMsg('Không phát lại được, thử bấm Play nha!');
    }
  }, [item.id, onRequestPlay]);

  const handleSeek = useCallback(
    (value: number) => {
      const el = localRef.current;
      if (!el || duration <= 0) return;
      const next = Math.max(0, Math.min(duration, value));
      el.currentTime = next;
      setCurrentTime(next);
      if (next < duration - 0.1) setHasEnded(false);
    },
    [duration]
  );

  const handleToggleMute = useCallback(() => {
    const el = localRef.current;
    soundBox.click();
    const next = !muted;
    setMuted(next);
    if (el) el.muted = next;
  }, [muted]);

  return (
    <div
      className="relative rounded-[10px] border-[2.5px] border-[#1e0b10] bg-white p-3 transition-all duration-300"
      style={{
        boxShadow: isActive && isPlaying
          ? `0 6px 0 #1e0b10, 0 0 0 4px ${item.activeColor}35`
          : '0 4px 0 rgba(30,11,16,0.2)',
      }}
    >
      {/* Hidden video element — audio only, NO visible video frame */}
      <video
        ref={setRef}
        src={item.src}
        playsInline
        preload="metadata"
        muted={muted}
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none absolute h-0 w-0 opacity-0"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d)) setDuration(d);
        }}
        onDurationChange={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d)) setDuration(d);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onPlay={() => {
          setIsPlaying(true);
          setHasEnded(false);
        }}
        onPause={() => {
          setIsPlaying(false);
          onEndedOrPaused(item.id);
        }}
        onEnded={() => {
          setIsPlaying(false);
          setHasEnded(true);
          onEndedOrPaused(item.id);
        }}
        onError={() => {
          setIsPlaying(false);
          setErrorMsg('Chưa tải được file voice này!');
          onEndedOrPaused(item.id);
        }}
      />

      {/* Voice bar row: Play button + Animated waveform */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={`${isPlaying ? 'Tạm dừng' : 'Play'} ${item.label}`}
          className="retro-btn flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-full px-3.5 font-retro-mono text-[11px] font-bold text-white hover:brightness-105"
          style={{
            background: `linear-gradient(180deg, ${item.btnFrom} 0%, ${item.btnTo} 100%)`,
          }}
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5 fill-current" />
              <span>Pause</span>
            </>
          ) : hasEnded ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Lại</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Play</span>
            </>
          )}
        </button>

        {/* Waveform bars */}
        <div
          className="flex h-10 flex-1 items-center justify-between gap-[2px] rounded-[7px] border border-[#1e0b10]/15 px-2"
          style={{ backgroundColor: item.waveBg }}
          aria-hidden="true"
        >
          {WAVE_BARS.map((ratio, idx) => {
            const filled = (idx + 1) / WAVE_BARS.length <= progress;
            return (
              <span
                key={idx}
                className={`w-full max-w-[3.5px] rounded-full transition-colors duration-150 ${
                  isPlaying ? 'animate-voice-bar' : ''
                }`}
                style={
                  {
                    height: `${Math.round(10 + ratio * 22)}px`,
                    backgroundColor: filled
                      ? item.activeColor
                      : isPlaying
                      ? item.btnFrom
                      : item.idleBar,
                    '--vb-dur': `${(0.5 + (idx % 5) * 0.13).toFixed(2)}s`,
                    '--vb-delay': `${((idx % 6) * 0.07).toFixed(2)}s`,
                  } as React.CSSProperties
                }
              />
            );
          })}
        </div>
      </div>

      {/* Seek bar + time + replay/mute */}
      <div className="mt-2 flex items-center gap-2">
        <span className="w-8 shrink-0 font-retro-mono text-[9.5px] font-bold text-[#6e101f]">
          {formatTime(currentTime)}
        </span>
        <input
          type="range"
          min={0}
          max={duration > 0 ? duration : 1}
          step={0.05}
          value={duration > 0 ? currentTime : 0}
          onChange={(e) => handleSeek(Number(e.target.value))}
          disabled={duration <= 0}
          aria-label={`Tua voice ${item.label}`}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full border border-[#1e0b10]/30 bg-[#f6f1ea] disabled:cursor-default disabled:opacity-55"
          style={{ accentColor: item.activeColor }}
        />
        <span className="w-8 shrink-0 text-right font-retro-mono text-[9.5px] font-bold text-[#8c5a6c]">
          {formatTime(duration)}
        </span>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={handleReplay}
            title="Phát lại từ đầu"
            aria-label="Phát lại từ đầu"
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#1e0b10]/55 bg-[#fff8f5] text-[#5d2038] transition hover:bg-[#ffe4ec] active:scale-95"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={handleToggleMute}
            title={muted ? 'Bật tiếng' : 'Tắt tiếng'}
            aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#1e0b10]/55 bg-[#f5f9ff] text-[#28527a] transition hover:bg-[#dceeff] active:scale-95"
          >
            {muted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
          </button>
        </div>
      </div>

      {errorMsg && (
        <p className="mt-1.5 font-retro-mono text-[10px] font-bold text-[#b81d46]">{errorMsg}</p>
      )}

      {/* Sender Name RIGHT UNDERNEATH the voice bar (as requested!) */}
      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-dashed border-[#1e0b10]/15 pt-2">
        <div
          className="inline-flex items-center gap-1.5 rounded-full border border-[#1e0b10]/60 px-2.5 py-0.5 text-[11px] font-bold shadow-[0_1.5px_0_rgba(30,11,16,0.16)]"
          style={{ backgroundColor: item.tagColor, color: item.tagText }}
        >
          <PixelHeart
            filled
            color={item.activeColor}
            className={`h-3 w-3 shrink-0 ${isPlaying ? 'animate-bounce' : ''}`}
          />
          <span className="leading-snug">{item.label}</span>
        </div>

        <span className="shrink-0 font-retro-mono text-[9px] font-bold text-[#9a6a7d]">
          {isPlaying ? '🔊 Đang nói' : '🎙 Voice'}
        </span>
      </div>
    </div>
  );
};

interface LetterWishesPageProps {
  onBack: () => void;
  onStartMedia?: () => void;
}

export const LetterWishesPage: React.FC<LetterWishesPageProps> = ({
  onBack,
  onStartMedia,
}) => {
  const [phase, setPhase] = useState<'opening' | 'fading' | 'open'>('opening');
  const [activeId, setActiveId] = useState<MediaId | null>(null);
  const [lusyPlaying, setLusyPlaying] = useState(false);

  const voiceRefs = useRef<Partial<Record<Exclude<MediaId, 'lusy'>, HTMLVideoElement | null>>>({});
  const lusyRef = useRef<HTMLVideoElement | null>(null);

  // Envelope opening sequence
  useEffect(() => {
    if (phase === 'open') return;
    const t1 = window.setTimeout(() => {
      setPhase('fading');
    }, 1350);
    const t2 = window.setTimeout(() => {
      setPhase('open');
    }, 1820);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [phase === 'open']);

  // Stop all media when leaving page
  useEffect(() => {
    const vRefs = voiceRefs.current;
    const lRef = lusyRef.current;
    return () => {
      Object.values(vRefs).forEach((el) => el?.pause());
      lRef?.pause();
    };
  }, []);

  const pauseAllExcept = useCallback((keep: MediaId) => {
    (Object.keys(voiceRefs.current) as Array<Exclude<MediaId, 'lusy'>>).forEach((id) => {
      if (id !== keep) {
        voiceRefs.current[id]?.pause();
      }
    });
    if (keep !== 'lusy') {
      lusyRef.current?.pause();
    }
  }, []);

  const registerVoiceRef = useCallback(
    (id: Exclude<MediaId, 'lusy'>, el: HTMLVideoElement | null) => {
      voiceRefs.current[id] = el;
    },
    []
  );

  const handleRequestVoicePlay = useCallback(
    (id: Exclude<MediaId, 'lusy'>) => {
      onStartMedia?.();
      pauseAllExcept(id);
      setActiveId(id);
    },
    [onStartMedia, pauseAllExcept]
  );

  const handleVoicePausedOrEnded = useCallback((id: Exclude<MediaId, 'lusy'>) => {
    setActiveId((prev) => (prev === id ? null : prev));
  }, []);

  const handleLusyPlay = useCallback(() => {
    onStartMedia?.();
    pauseAllExcept('lusy');
    setActiveId('lusy');
    setLusyPlaying(true);
  }, [onStartMedia, pauseAllExcept]);

  const handleReplayEnvelope = useCallback(() => {
    soundBox.click();
    Object.values(voiceRefs.current).forEach((el) => el?.pause());
    lusyRef.current?.pause();
    setActiveId(null);
    setLusyPlaying(false);
    setPhase('opening');
  }, []);

  const handleBackClick = useCallback(() => {
    soundBox.click();
    Object.values(voiceRefs.current).forEach((el) => el?.pause());
    lusyRef.current?.pause();
    onBack();
  }, [onBack]);

  const activeSpeaker = useMemo(() => {
    if (activeId === 'lusy') return 'Em của Đạt (Lusy) 🎬';
    const found = VOICE_ITEMS.find((v) => v.id === activeId);
    return found ? `${found.shortName} đang gửi lời chúc 💌` : null;
  }, [activeId]);

  const isAnyPlaying = activeId !== null;

  return (
    <div
      className="animate-screen-in fixed inset-0 z-20 flex flex-col items-center overflow-y-auto px-3 py-15 sm:px-6 sm:py-12"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #fffaf2 0%, #ffeef4 48%, #f2e6ff 100%)',
      }}
    >
      {/* Dreamy pastel glows */}
      <div className="pointer-events-none fixed -top-24 left-6 h-72 w-72 rounded-full bg-[#ffd9b8]/50 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-24 right-6 h-80 w-80 rounded-full bg-[#ffc4de]/55 blur-3xl" />
      <div className="pointer-events-none fixed top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffe8a3]/35 blur-3xl" />

      {/* Background twinkling stars & sparkles */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {[
          { top: '10%', left: '8%', color: '#ff9f43', size: 22, delay: '0s' },
          { top: '14%', right: '9%', color: '#ff70a6', size: 20, delay: '0.5s' },
          { bottom: '12%', left: '10%', color: '#b89aff', size: 22, delay: '1.0s' },
          { bottom: '14%', right: '11%', color: '#ffd166', size: 24, delay: '0.2s' },
          { top: '48%', left: '4%', color: '#ff8fb8', size: 16, delay: '1.3s' },
          { top: '52%', right: '4%', color: '#70d6ff', size: 16, delay: '0.8s' },
        ].map((s, idx) => (
          <div
            key={idx}
            className="animate-twinkle-star absolute"
            style={{
              top: s.top,
              left: s.left,
              right: s.right,
              bottom: s.bottom,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: s.delay,
            }}
          >
            <FourPointSparkle color={s.color} className="h-full w-full" />
          </div>
        ))}
      </div>

      {/* Top-Left Back & Replay Letter Controls */}
      <div className="fixed top-3.5 left-3.5 z-40 flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleBackClick}
          className="retro-btn flex cursor-pointer items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 font-retro-mono text-[11px] font-bold text-[#5d2038] backdrop-blur-sm hover:bg-[#fff0dc]"
          title="Quay lại chọn quà"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Chọn quà</span>
        </button>

        {phase === 'open' && (
          <button
            type="button"
            onClick={handleReplayEnvelope}
            className="retro-btn hidden cursor-pointer items-center gap-1 rounded-full bg-white/85 px-2.5 py-1.5 font-retro-mono text-[10.5px] font-bold text-[#8c4322] backdrop-blur-sm hover:bg-[#ffe8cc] sm:flex"
            title="Xem lại hiệu ứng mở lá thư"
          >
            <MailOpen className="h-3.5 w-3.5" />
            <span>Mở lại thư</span>
          </button>
        )}
      </div>

      {/* Main Content Frame */}
      <div
        className={`relative z-10 my-auto w-full max-w-[1120px] transition-all duration-700 ${
          phase === 'open'
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-6 scale-95 opacity-0'
        }`}
      >
        {/* Header */}
        <div className="mb-4 text-center sm:mb-5">
          <div className="mx-auto mb-1.5 inline-flex items-center gap-2 rounded-full border-2 border-[#5d2038] bg-[#fff3dc] px-4 py-1 shadow-[0_3px_0_rgba(93,32,56,0.18)]">
            <PixelHeart filled color="#ff4d88" className="h-3.5 w-3.5" />
            <span className="font-retro-mono text-[10px] font-bold tracking-[0.14em] text-[#8a3d00] uppercase sm:text-[11px]">
              Lời chúc mấy cốt của Đạt
            </span>
            <PixelHeart filled color="#ff4d88" className="h-3.5 w-3.5" />
          </div>
          <h1 className="font-retro text-4xl leading-none font-bold tracking-wide text-[#6e101f] sm:text-5xl">
             Minh Anh iu uoiii
          </h1>
          <p className="mt-1 text-xs font-semibold text-[#9a5c76] sm:text-[13px]">
            Bấm nút Play từng khung để nghe  nha 💌
          </p>
        </div>

        {/* Outer Retro Burgundy-Bordered Card containing Left Voices + Center Cake + Right Video */}
        <div className="relative rounded-[6px] border-[3px] border-[#1e0b10] bg-[#6e101f] p-[7px] pt-0 shadow-[0_24px_60px_rgba(48,14,26,0.28)]">
          {/* Title bar */}
          <div className="flex h-8.5 items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 rounded-full border border-[#1e0b10] ${
                  isAnyPlaying ? 'animate-pulse bg-[#ff4d88]' : 'bg-[#ffd166]'
                }`}
              />
              <span className="font-retro text-lg tracking-wider text-[#fce8ed]">
                loi_chuc_2512.letter
              </span>
            </div>
            <span className="rounded bg-[#4c0a15] px-2 py-0.5 font-retro-mono text-[9.5px] font-bold tracking-wider text-[#ffd6e0] uppercase">
              4 LỜI CHÚC • 🎂
            </span>
          </div>

          {/* Inner Cream Paper Grid */}
          <div className="retro-paper relative grid grid-cols-1 items-center gap-5 border-2 border-[#1e0b10] px-4 py-5 sm:px-6 sm:py-6 lg:grid-cols-[1.12fr_0.9fr_1.04fr] lg:gap-5">
            {/* CENTER CAKE (ordered first on mobile, middle column on desktop!) */}
            <div className="order-1 flex flex-col items-center justify-center py-2 lg:order-2">
              <div className="relative flex flex-col items-center">
                {/* Soft glowing candlelight halo behind the cake */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#ffe29a]/75 via-[#ffc1dc]/65 to-[#d7c2ff]/55 blur-2xl transition-opacity duration-500 ${
                    isAnyPlaying ? 'animate-voice-halo opacity-100' : 'opacity-75'
                  }`}
                />

                {/* Decorative floating stars & hearts around the birthday cake */}
                <PixelStar
                  color="#ffb703"
                  size={24}
                  className="animate-twinkle-star pointer-events-none absolute -top-2 -left-4"
                />
                <PixelStar
                  color="#ff5c93"
                  size={20}
                  className="animate-twinkle-star pointer-events-none absolute top-4 -right-5"
                  style={{ animationDelay: '0.6s' }}
                />
                <PixelHeart
                  filled
                  color="#ff4d88"
                  className={`pointer-events-none absolute bottom-14 -left-6 h-5 w-5 ${
                    isAnyPlaying ? 'animate-bounce' : 'animate-heart-bob'
                  }`}
                />
                <div
                  className="animate-twinkle-star pointer-events-none absolute right-[-22px] bottom-16 h-6 w-6"
                  style={{ animationDelay: '0.9s' }}
                >
                  <FourPointSparkle color="#38b6ff" className="h-full w-full" />
                </div>

                {/* BIG CENTERPIECE PIXEL BIRTHDAY CAKE */}
                <div className="animate-float-slow relative z-10 flex items-center justify-center">
                  <PixelCake className="h-44 w-38 drop-shadow-[0_12px_18px_rgba(93,32,56,0.22)] sm:h-52 sm:w-44 lg:h-60 lg:w-52" />
                </div>

                {/* Cute oval cake-stand shadow */}
                <div
                  aria-hidden="true"
                  className="relative z-0 -mt-2 h-4 w-44 rounded-full bg-[#e7d6c6]/80 blur-[2px] sm:w-52"
                />

                {/* Ribbon caption under the cake */}
                <div className="relative z-10 mt-3 rounded-full border-2 border-[#1e0b10] bg-gradient-to-r from-[#ffe0ec] via-[#fff5c4] to-[#e0f4ff] px-4 py-1 text-center shadow-[0_3px_0_#1e0b10]">
                  <p className="font-retro text-xl leading-none font-bold text-[#6e101f]">
                    Happy Birthday!
                  </p>
                  <p className="mt-0.5 font-retro-mono text-[9.5px] font-bold tracking-wider text-[#8c2d52] uppercase">
                    25/12 • Noeliuuoiiii ✨
                  </p>
                </div>

                {/* Dynamic speaking indicator pill */}
                <div className="mt-2.5 min-h-[24px]">
                  {activeSpeaker && (
                    <span className="inline-flex animate-pulse items-center gap-1.5 rounded-full border border-[#1e0b10]/50 bg-[#fff8dc] px-3 py-0.5 font-retro-mono text-[10px] font-bold text-[#7a3f00]">
                      {activeSpeaker}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* LEFT COLUMN: 3 Audio-Only Voice Bars (Duy, Hồng Phúc, Thanh Trí) */}
            <div className="order-2 flex flex-col gap-3 lg:order-1">
              <div className="flex items-center gap-2 px-1">
                <span className="rounded-full border border-[#1e0b10]/50 bg-[#ffe8d6] px-2.5 py-0.5 font-retro-mono text-[9.5px] font-bold tracking-wider text-[#8a3d00] uppercase">
                  🎙 3 Lời chúc Voice
                </span>
                <span className="h-[2px] flex-1 rounded-full bg-[#1e0b10]/10" />
              </div>

              {VOICE_ITEMS.map((item) => (
                <HiddenVoiceCard
                  key={item.id}
                  item={item}
                  isActive={activeId === item.id}
                  registerRef={registerVoiceRef}
                  onRequestPlay={handleRequestVoicePlay}
                  onEndedOrPaused={handleVoicePausedOrEnded}
                />
              ))}
            </div>

            {/* RIGHT COLUMN: Lusy's Visible Video Card ("Em của Đạt") */}
            <div className="order-3 flex flex-col items-center">
              <div className="mb-2 flex w-full items-center gap-2 px-1">
                <span className="rounded-full border border-[#1e0b10]/50 bg-[#e0f4ff] px-2.5 py-0.5 font-retro-mono text-[9.5px] font-bold tracking-wider text-[#20547a] uppercase">
                  🎬 Video đặc biệt
                </span>
                <span className="h-[2px] flex-1 rounded-full bg-[#1e0b10]/10" />
              </div>

              {/* Cute Polaroid / Retro Screen Frame */}
              <div
                className="relative w-full max-w-[330px] rounded-[10px] border-[3px] border-[#1e0b10] bg-[#fffdf9] p-2.5 pb-3.5 transition-all duration-300"
                style={{
                  boxShadow: lusyPlaying
                    ? '0 7px 0 #1e0b10, 0 0 0 5px rgba(86,180,245,0.35)'
                    : '6px 7px 0 rgba(30,11,16,0.24)',
                }}
              >
                {/* Decorative pastel striped washi tape */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3.5 left-1/2 z-20 h-5 w-20 -translate-x-1/2 -rotate-2 border border-[#1e0b10]/25 shadow-sm"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(-45deg, rgba(255,184,212,0.94), rgba(255,184,212,0.94) 6px, rgba(224,244,255,0.96) 6px, rgba(224,244,255,0.96) 12px)',
                  }}
                />

                {/* Corner heart sticker */}
                <div className="pointer-events-none absolute -right-3 -bottom-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1e0b10] bg-[#ffe0ec] shadow-[0_2px_0_#1e0b10]">
                  <PixelHeart
                    filled
                    color="#ff4d88"
                    className={`h-4 w-4 ${lusyPlaying ? 'animate-bounce' : 'animate-heart-bob'}`}
                  />
                </div>

                {/* Visible Video + Audio Player */}
                <div className="relative overflow-hidden rounded-[6px] border-2 border-[#1e0b10] bg-[#1a0d14]">
                  <video
                    ref={lusyRef}
                    src={videoLusy}
                    controls
                    playsInline
                    preload="metadata"
                    className="max-h-[300px] w-full bg-[#1a0d14] object-contain sm:max-h-[320px]"
                    onPlay={handleLusyPlay}
                    onPause={() => {
                      setLusyPlaying(false);
                      setActiveId((prev) => (prev === 'lusy' ? null : prev));
                    }}
                    onEnded={() => {
                      setLusyPlaying(false);
                      setActiveId((prev) => (prev === 'lusy' ? null : prev));
                    }}
                  />
                </div>

                {/* Sender Name RIGHT UNDERNEATH Lusy's video */}
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#1e0b10]/65 bg-[#e0f4ff] px-3 py-1 text-xs font-bold text-[#1d4e73] shadow-[0_2px_0_rgba(30,11,16,0.16)]">
                    <PixelHeart
                      filled
                      color="#ff4d88"
                      className={`h-3.5 w-3.5 ${lusyPlaying ? 'animate-bounce' : ''}`}
                    />
                    <span>Em của Đạt</span>
                  </div>
                  <span className="font-retro-mono text-[9.5px] font-bold text-[#8c5a6c]">
                    {lusyPlaying ? '🔊 Đang phát' : 'Video + Voice'}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom corner pixel daisies */}
            <div className="pointer-events-none absolute right-3 bottom-2 left-3 flex justify-between">
              <PixelDaisyCorner className="h-4 w-4" />
              <PixelDaisyCorner className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Opening 3D Envelope Curtain Animation ("bấm vào phần chọn Lá Thư đó sẽ có hiệu ứng mở ra") */}
      {phase !== 'open' && (
        <div
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-4 ${
            phase === 'fading' ? 'animate-letter-fade' : ''
          }`}
          style={{
            background:
              'radial-gradient(ellipse 75% 75% at 50% 48%, #fffaf2 0%, #ffe6f0 50%, #efdfff 100%)',
          }}
        >
          {/* Floating burst hearts around envelope */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {[
              { x: -120, y: -90, color: '#ff5c93', delay: '0.45s' },
              { x: 125, y: -85, color: '#ff9f43', delay: '0.52s' },
              { x: -85, y: -135, color: '#c084fc', delay: '0.6s' },
              { x: 95, y: -140, color: '#56b4f5', delay: '0.58s' },
              { x: 0, y: -165, color: '#ff4d88', delay: '0.65s' },
            ].map((h, idx) => (
              <div
                key={idx}
                className="absolute top-1/2 left-1/2"
                style={
                  {
                    '--px': `${h.x}px`,
                    '--py': `${h.y}px`,
                    '--pscale': '1.25',
                    '--prot': `${idx % 2 === 0 ? -20 : 20}deg`,
                    animation: `mysteryBurstParticle 1.2s ease-out ${h.delay} forwards`,
                    opacity: 0,
                  } as React.CSSProperties
                }
              >
                <PixelHeart filled color={h.color} className="h-6 w-6" />
              </div>
            ))}
          </div>

          <div className="perspective-1200 relative h-[180px] w-[268px] sm:h-[205px] sm:w-[310px]">
            {/* Envelope back */}
            <div className="absolute inset-0 rounded-[8px] border-[3px] border-[#1e0b10] bg-[#ffe0c2] shadow-[0_14px_30px_rgba(68,24,42,0.22)]" />

            {/* Letter sheet rising out from inside */}
            <div className="animate-letter-sheet absolute right-4 bottom-3 left-4 z-10 flex h-[150px] flex-col items-center justify-center rounded-[6px] border-[2.5px] border-[#1e0b10] bg-[#fffdf7] px-3 text-center shadow-md sm:h-[168px]">
              <PixelCake className="h-16 w-14 sm:h-18 sm:w-16" />
              <p className="mt-1 font-retro text-2xl leading-none font-bold text-[#6e101f]">
                Lời chúc 25/12
              </p>
              <p className="mt-0.5 font-retro-mono text-[9.5px] font-bold text-[#9a5c76]">
                Từ người thân của Đạt gửi Minh Anh ✨
              </p>
            </div>

            {/* Envelope bottom V-pocket */}
            <svg
              viewBox="0 0 300 190"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            >
              <polygon
                points="2,2 150,115 2,188"
                fill="#ffefd6"
                stroke="#1e0b10"
                strokeWidth="3"
              />
              <polygon
                points="298,2 150,115 298,188"
                fill="#ffe5c4"
                stroke="#1e0b10"
                strokeWidth="3"
              />
              <polygon
                points="2,188 150,96 298,188"
                fill="#ffd6c2"
                stroke="#1e0b10"
                strokeWidth="3"
              />
            </svg>

            {/* Top flap opening in 3D */}
            <div className="animate-letter-flap preserve-3d absolute inset-x-0 top-0 z-30 h-[108px] sm:h-[122px]">
              <svg
                viewBox="0 0 300 118"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-sm"
              >
                <polygon
                  points="2,2 298,2 150,112"
                  fill="#ffc8d8"
                  stroke="#1e0b10"
                  strokeWidth="3"
                />
              </svg>
              {/* Cute heart wax seal on flap */}
              <div className="absolute bottom-3 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-[2.5px] border-[#1e0b10] bg-[#ff4d88] shadow-[0_3px_0_#1e0b10]">
                <PixelHeart filled color="#fff5f8" className="h-5 w-5" />
              </div>
            </div>
          </div>

          <p className="mt-8 animate-pulse font-retro-mono text-xs font-bold tracking-wider text-[#6e101f]">
            Đang mở lá thư cho Minh Anh... 💌
          </p>
        </div>
      )}
    </div>
  );
};
