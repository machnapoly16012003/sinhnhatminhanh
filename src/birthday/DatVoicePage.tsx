import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import anhdatPhoto from '../img/anhdat.jpg';
import datVoiceVideo from '../video/videodat.mp4';
import { FourPointSparkle, PixelDaisyCorner, PixelHeart, PixelStar } from './PixelArt';
import { soundBox } from './musicBox';

interface DatVoicePageProps {
  onBack: () => void;
  onStartVoice?: () => void;
}

const WAVE_BARS = [
  0.38, 0.62, 0.85, 0.54, 0.95, 0.72, 0.44, 0.88,
  0.65, 1.0, 0.76, 0.48, 0.9, 0.68, 0.52, 0.84,
  0.74, 0.92, 0.58, 0.8, 0.46, 0.7, 0.86, 0.5,
  0.78, 0.62, 0.9, 0.44, 0.68, 0.54, 0.74, 0.4,
];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export const DatVoicePage: React.FC<DatVoicePageProps> = ({ onBack, onStartVoice }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const progress = useMemo(
    () => (duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0),
    [currentTime, duration]
  );

  useEffect(() => {
    const el = videoRef.current;
    return () => {
      if (el) {
        el.pause();
      }
    };
  }, []);

  const handleTogglePlay = useCallback(async () => {
    const el = videoRef.current;
    if (!el) return;
    setErrorMsg(null);

    if (el.paused || el.ended) {
      if (el.ended) {
        el.currentTime = 0;
        setHasEnded(false);
      }
      // Pause background Happy Birthday music box so Đạt's voice is crystal clear
      onStartVoice?.();
      try {
        await el.play();
        setHasStarted(true);
      } catch {
        setErrorMsg('Không phát được âm thanh, Minh Anh bấm thử lại nha!');
      }
    } else {
      el.pause();
    }
  }, [onStartVoice]);

  const handleReplay = useCallback(async () => {
    const el = videoRef.current;
    if (!el) return;
    soundBox.click();
    setErrorMsg(null);
    el.currentTime = 0;
    setCurrentTime(0);
    setHasEnded(false);
    onStartVoice?.();
    try {
      await el.play();
      setHasStarted(true);
    } catch {
      setErrorMsg('Không phát lại được, Minh Anh thử bấm nút Play nha!');
    }
  }, [onStartVoice]);

  const handleSeek = useCallback(
    (value: number) => {
      const el = videoRef.current;
      if (!el || duration <= 0) return;
      const next = Math.max(0, Math.min(duration, value));
      el.currentTime = next;
      setCurrentTime(next);
      if (next < duration - 0.1) {
        setHasEnded(false);
      }
    },
    [duration]
  );

  const handleToggleMute = useCallback(() => {
    const el = videoRef.current;
    soundBox.click();
    const next = !muted;
    setMuted(next);
    if (el) {
      el.muted = next;
    }
  }, [muted]);

  const hintText = errorMsg
    ? errorMsg
    : isPlaying
    ? 'Suỵt... đang nghe lời của Đạt nè 💌'
    : hasEnded
    ? 'Nghe xong rồi nè! Bấm phát lại nếu muốn nghe nữa nha ✨'
    : hasStarted
    ? 'Bấm nút Play để nghe tiếp nha 🎧'
    : 'Minh Anh bấm nút Play đi 👉';

  return (
    <div
      className="animate-screen-in fixed inset-0 z-20 flex flex-col items-center justify-center overflow-y-auto px-4 py-14 sm:py-10"
      style={{
        background:
          'radial-gradient(ellipse 80% 75% at 50% 42%, #fff9fc 0%, #e7f4ff 48%, #f2e5ff 100%)',
      }}
    >
      {/* Hidden video element — audio only, no visible video frame! */}
      <video
        ref={videoRef}
        src={datVoiceVideo}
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
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onPlay={() => {
          setIsPlaying(true);
          setHasEnded(false);
        }}
        onPause={() => {
          setIsPlaying(false);
        }}
        onEnded={() => {
          setIsPlaying(false);
          setHasEnded(true);
        }}
        onError={() => {
          setIsPlaying(false);
          setErrorMsg('Chưa tải được file voice, thử tải lại trang nha!');
        }}
      />

      {/* Soft dreamy ambient glows */}
      <div className="pointer-events-none fixed -top-24 left-8 h-72 w-72 rounded-full bg-[#b8e4ff]/55 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-24 right-8 h-80 w-80 rounded-full bg-[#ffd1e6]/55 blur-3xl" />
      <div className="pointer-events-none fixed top-1/3 right-1/5 h-52 w-52 rounded-full bg-[#e0ccff]/45 blur-3xl" />

      {/* Background twinkling stars & cute floating dots */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {[
          { top: '12%', left: '10%', color: '#56b4f5', size: 22, delay: '0s' },
          { top: '18%', right: '13%', color: '#ff8fb8', size: 20, delay: '0.6s' },
          { bottom: '16%', left: '14%', color: '#b89aff', size: 24, delay: '1.1s' },
          { bottom: '14%', right: '12%', color: '#ffd166', size: 18, delay: '0.3s' },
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

      {/* Top-Left Back Button */}
      <button
        type="button"
        onClick={() => {
          soundBox.click();
          videoRef.current?.pause();
          onBack();
        }}
        className="retro-btn fixed top-3.5 left-3.5 z-40 flex cursor-pointer items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 font-retro-mono text-[11px] font-bold text-[#5d2038] backdrop-blur-sm hover:bg-[#e0f4ff]"
        title="Quay lại chọn quà"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Chọn quà</span>
      </button>

      {/* Main Retro Window Card: "Lời của Đạt" */}
      <div
        className="relative z-10 my-auto w-full max-w-[470px] rounded-[4px] border-[3px] border-[#1e0b10] bg-[#6e101f] p-[7px] pt-0 shadow-[0_22px_52px_rgba(40,12,28,0.28)]"
        style={{ animation: 'dialogPop 0.38s cubic-bezier(0.22, 1.32, 0.36, 1) both' }}
      >
        {/* Title bar */}
        <div className="flex h-8.5 items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full border border-[#1e0b10] ${
                isPlaying ? 'animate-pulse bg-[#ff4d88]' : 'bg-[#ffd166]'
              }`}
            />
            <span className="font-retro text-lg tracking-wider text-[#fce8ed]">
              loi_cua_dat.voice
            </span>
          </div>
          <span className="rounded bg-[#4c0a15] px-2 py-0.5 font-retro-mono text-[9.5px] font-bold tracking-wider text-[#ffd6e0] uppercase">
            {isPlaying ? 'ĐANG PHÁT' : hasEnded ? 'ĐÃ XONG' : 'SẴN SÀNG'}
          </span>
        </div>

        {/* Inner Cream Paper Card */}
        <div className="retro-paper relative flex flex-col items-center border-2 border-[#1e0b10] px-5 pt-4 pb-6 sm:px-7">
          {/* Header badge + title */}
          <div className="mb-1 inline-flex items-center gap-1.5 rounded-full border-2 border-[#5d2038] bg-[#e0f4ff] px-3 py-0.5 shadow-[0_2px_0_rgba(93,32,56,0.18)]">
            <PixelHeart filled color="#ff4d88" className="h-3 w-3" />
            <span className="font-retro-mono text-[9.5px] font-bold tracking-[0.12em] text-[#28527a] uppercase">
              25/12 • Gửi Noeliuuoiiii
            </span>
            <PixelHeart filled color="#ff4d88" className="h-3 w-3" />
          </div>

          <h1 className="font-retro text-4xl leading-tight font-bold tracking-wide text-[#6e101f] sm:text-[42px]">
            Lời của Đạt
          </h1>

          {/* TOP: Đạt's Framed Polaroid Photo */}
          <div className="relative mt-2.5 mb-4 flex items-center justify-center">
            {/* Soft animated halo pulsing when voice is playing */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-3 rounded-[16px] bg-gradient-to-br from-[#98d8ff]/65 via-[#ff9ec2]/55 to-[#c7a4ff]/65 blur-xl transition-opacity duration-500 ${
                isPlaying ? 'animate-voice-halo opacity-100' : 'opacity-35'
              }`}
            />

            <div
              className={`relative w-[198px] rounded-[8px] border-[3px] border-[#1e0b10] bg-[#fffdf9] p-2.5 pb-3 shadow-[6px_7px_0_rgba(30,11,16,0.26)] transition-transform duration-500 sm:w-[218px] ${
                isPlaying ? 'rotate-0 scale-[1.02]' : '-rotate-2 hover:rotate-0'
              }`}
            >
              {/* Cute pastel striped washi tape */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3.5 left-1/2 z-20 h-5 w-20 -translate-x-1/2 rotate-2 border border-[#1e0b10]/25 shadow-sm"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, rgba(152,216,255,0.92), rgba(152,216,255,0.92) 6px, rgba(224,244,255,0.96) 6px, rgba(224,244,255,0.96) 12px)',
                }}
              />

              {/* Tiny corner stickers */}
              <PixelStar
                color="#ffe066"
                size={22}
                className="animate-twinkle-star pointer-events-none absolute -top-3 -left-3 z-20"
              />
              <div className="pointer-events-none absolute -right-3 -bottom-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1e0b10] bg-[#ffe0ec] shadow-[0_2px_0_#1e0b10]">
                <PixelHeart
                  filled
                  color="#ff4d88"
                  className={`h-4 w-4 ${isPlaying ? 'animate-bounce' : 'animate-heart-bob'}`}
                />
              </div>

              {/* Photo container */}
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[4px] border-2 border-[#1e0b10] bg-[#2a1d24]">
                <img
                  src={anhdatPhoto}
                  alt="Ảnh của Đạt"
                  className="h-full w-full object-cover object-center transition-transform duration-700"
                  style={{
                    transform: isPlaying ? 'scale(1.04)' : 'scale(1)',
                  }}
                />
              </div>

              {/* Cute Polaroid caption */}
              <p className="mt-2 text-center font-retro text-lg leading-none font-bold text-[#5d2038]">
                Đây là Đạt nè 😘
              </p>
            </div>
          </div>

          {/* Cute hint bubble above the voice player */}
          <div
            className={`mb-2.5 flex items-center gap-1.5 rounded-full border-2 border-[#1e0b10] px-3.5 py-1 font-retro-mono text-[11px] font-bold shadow-[0_2px_0_rgba(30,11,16,0.18)] transition-colors ${
              errorMsg
                ? 'bg-[#ffe0e6] text-[#9e1634]'
                : isPlaying
                ? 'bg-[#e6f7ee] text-[#1f6b47]'
                : 'animate-bounce bg-[#fff3c4] text-[#6b3f00]'
            }`}
            style={{ animationDuration: isPlaying ? undefined : '2.2s' }}
          >
            <span>{hintText}</span>
          </div>

          {/* BOTTOM: Custom Audio-Only Voice Bar */}
          <div className="w-full rounded-[10px] border-[2.5px] border-[#1e0b10] bg-white p-3.5 shadow-[0_5px_0_rgba(30,11,16,0.18)] sm:p-4">
            {/* Top row: Play button + Animated Waveform */}
            <div className="flex items-center gap-3">
              {/* Prominent Play / Pause Button */}
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Tạm dừng' : hasEnded ? 'Phát lại' : 'Play'}
                className="retro-btn flex h-12 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-b from-[#ff7aa8] to-[#ff4d88] px-4 font-retro-mono text-xs font-bold text-white hover:brightness-105 sm:px-5"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-4.5 w-4.5 fill-current" />
                    <span>Pause</span>
                  </>
                ) : hasEnded ? (
                  <>
                    <RotateCcw className="h-4 w-4" />
                    <span>Phát lại</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4.5 w-4.5 fill-current" />
                    <span>Play</span>
                  </>
                )}
              </button>

              {/* Live Animated Waveform Equalizer */}
              <div
                className="flex h-12 flex-1 items-center justify-between gap-[2.5px] rounded-[8px] border-2 border-[#1e0b10]/15 bg-[#f4f9ff] px-2.5"
                aria-hidden="true"
              >
                {WAVE_BARS.map((heightRatio, idx) => {
                  const barProgress = (idx + 1) / WAVE_BARS.length;
                  const active = barProgress <= progress;
                  return (
                    <span
                      key={idx}
                      className={`w-full max-w-[4px] rounded-full transition-colors duration-150 ${
                        isPlaying ? 'animate-voice-bar' : ''
                      }`}
                      style={
                        {
                          height: `${Math.round(14 + heightRatio * 26)}px`,
                          backgroundColor: active
                            ? '#ff4d88'
                            : isPlaying
                            ? '#8ccbf7'
                            : '#c9dceb',
                          '--vb-dur': `${(0.55 + (idx % 5) * 0.14).toFixed(2)}s`,
                          '--vb-delay': `${((idx % 7) * 0.08).toFixed(2)}s`,
                        } as React.CSSProperties
                      }
                    />
                  );
                })}
              </div>
            </div>

            {/* Seekable progress slider + timestamp row */}
            <div className="mt-3 flex items-center gap-2.5">
              <span className="w-9 shrink-0 font-retro-mono text-[10.5px] font-bold text-[#6e101f]">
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
                aria-label="Thanh tua voice"
                className="h-2 w-full cursor-pointer appearance-none rounded-full border border-[#1e0b10]/40 bg-[#e7f4ff] accent-[#ff4d88] disabled:cursor-default disabled:opacity-60"
              />

              <span className="w-9 shrink-0 text-right font-retro-mono text-[10.5px] font-bold text-[#8c5a6c]">
                {formatTime(duration)}
              </span>
            </div>

            {/* Mini utility buttons */}
            <div className="mt-2.5 flex items-center justify-between border-t border-dashed border-[#1e0b10]/15 pt-2">
              <span className="font-retro-mono text-[9.5px] font-bold text-[#8c5a6c]">
                🎙 Chỉ phát âm thanh (voice message)
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReplay}
                  title="Nghe lại từ đầu"
                  aria-label="Nghe lại từ đầu"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#1e0b10]/70 bg-[#fff5f8] text-[#5d2038] transition hover:bg-[#ffe0ec] active:scale-95"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleToggleMute}
                  title={muted ? 'Bật tiếng' : 'Tắt tiếng'}
                  aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#1e0b10]/70 bg-[#f0f8ff] text-[#28527a] transition hover:bg-[#d8eeff] active:scale-95"
                >
                  {muted ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Corner pixel daisies matching other retro windows */}
          <div className="pointer-events-none absolute right-3 bottom-2 left-3 flex justify-between">
            <PixelDaisyCorner className="h-4 w-4" />
            <PixelDaisyCorner className="h-4 w-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
