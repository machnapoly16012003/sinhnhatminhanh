import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Mic, Pause, Play, Sparkles } from 'lucide-react';
import datFunnyPhoto from '../img/dat1.jpg';
import datTamSuVideo from '../video/videotamsudat.mp4';
import { FourPointSparkle, PixelDaisyCorner, PixelHeart, PixelStar } from './PixelArt';
import { soundBox } from './musicBox';

interface VoiceOfDatPageProps {
  onBack: () => void;
  onStartVoice?: () => void;
}

interface BurstParticle {
  id: number;
  kind: 'sparkle' | 'heart' | 'note' | 'dot';
  symbol?: string;
  color: string;
  size: number;
  tx: number;
  ty: number;
  scale: number;
  rot: number;
  delay: number;
  duration: number;
}

const LEFT_BARS = [0.42, 0.78, 0.56, 0.96, 0.68, 0.48, 0.86];
const RIGHT_BARS = [0.86, 0.48, 0.68, 0.96, 0.56, 0.78, 0.42];
const INTRO_RING_BARS = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  angle: i * 18,
  height: 18 + (i % 4) * 9,
  delay: ((i % 6) * 0.09).toFixed(2),
}));

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function seeded(n: number) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const VoiceOfDatPage: React.FC<VoiceOfDatPageProps> = ({
  onBack,
  onStartVoice,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [phase, setPhase] = useState<'opening' | 'fading' | 'open'>('opening');
  const [introKey, setIntroKey] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const progressPct = useMemo(
    () => (duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0),
    [currentTime, duration]
  );

  // Grand opening soundwave reveal sequence
  useEffect(() => {
    setPhase('opening');
    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
    }, 1780);
    const doneTimer = window.setTimeout(() => {
      setPhase('open');
    }, 2350);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [introKey]);

  // Pause hidden video cleanly when leaving this screen
  useEffect(() => {
    const el = videoRef.current;
    if (el && Number.isFinite(el.duration) && el.duration > 0) {
      setDuration(el.duration);
    }
    return () => {
      if (el) {
        el.pause();
      }
    };
  }, []);

  const burstParticles = useMemo<BurstParticle[]>(() => {
    const colors = ['#ff7aa8', '#c084fc', '#ffe066', '#7ce8ff', '#ffb3c6', '#ffffff'];
    return Array.from({ length: 30 }, (_, i) => {
      const angle = (i / 30) * Math.PI * 2 + (seeded(i + 13) - 0.5) * 0.25;
      const dist = 105 + seeded(i + 29) * 210;
      const kind: BurstParticle['kind'] =
        i % 5 === 0 ? 'note' : i % 4 === 0 ? 'heart' : i % 3 === 0 ? 'sparkle' : 'dot';
      return {
        id: i,
        kind,
        symbol: i % 2 === 0 ? '♪' : '♫',
        color: colors[i % colors.length],
        size:
          kind === 'note'
            ? 20 + Math.round(seeded(i + 37) * 10)
            : kind === 'sparkle'
            ? 15 + Math.round(seeded(i + 41) * 12)
            : 12 + Math.round(seeded(i + 53) * 6),
        tx: Math.round(Math.cos(angle) * dist),
        ty: Math.round(Math.sin(angle) * dist),
        scale: 0.72 + seeded(i + 61) * 0.65,
        rot: Math.round((seeded(i + 73) - 0.5) * 120),
        delay: Number((0.28 + seeded(i + 83) * 0.45).toFixed(3)),
        duration: Number((1.05 + seeded(i + 97) * 0.45).toFixed(3)),
      };
    });
  }, []);

  const handleTogglePlay = useCallback(async () => {
    const el = videoRef.current;
    if (!el) return;
    setErrorMsg(null);

    if (el.paused || el.ended) {
      if (el.ended) {
        el.currentTime = 0;
      }
      // Silence Happy Birthday music box so Đạt's voice plays clearly
      onStartVoice?.();
      try {
        await el.play();
      } catch {
        setErrorMsg('Chưa phát được tiếng, Minh Anh bấm Play lại nha!');
      }
    } else {
      el.pause();
    }
  }, [onStartVoice]);

  const handleSeek = useCallback(
    (value: number) => {
      const el = videoRef.current;
      if (!el || duration <= 0) return;
      const next = Math.max(0, Math.min(duration, value));
      el.currentTime = next;
      setCurrentTime(next);
    },
    [duration]
  );

  const handleReplayIntro = useCallback(() => {
    soundBox.voiceChime();
    videoRef.current?.pause();
    setIntroKey((k) => k + 1);
  }, []);

  const handleBack = useCallback(() => {
    soundBox.click();
    videoRef.current?.pause();
    onBack();
  }, [onBack]);

  return (
    <div
      className="animate-screen-in fixed inset-0 z-20 flex flex-col items-center justify-center overflow-y-auto px-4 py-14 sm:py-10"
      style={{
        background:
          'radial-gradient(ellipse 80% 75% at 50% 42%, #fff8fc 0%, #fde6f2 44%, #e9dcff 100%)',
      }}
    >
      {/* Hidden video element — strictly audio only, zero visible frame! */}
      <video
        ref={videoRef}
        src={datTamSuVideo}
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none fixed -left-[9999px] h-0 w-0 opacity-0"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onDurationChange={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
          if (videoRef.current) {
            videoRef.current.currentTime = 0;
          }
        }}
        onError={() => {
          setIsPlaying(false);
          setErrorMsg('Chưa tải được file voice, thử tải lại trang nha!');
        }}
      />

      {/* Dreamy floating ambient aurora blobs */}
      <div className="pointer-events-none fixed -top-24 -left-10 h-80 w-80 rounded-full bg-[#ffb3d1]/55 blur-3xl" />
      <div className="pointer-events-none fixed -right-10 -bottom-24 h-80 w-80 rounded-full bg-[#c9b3ff]/55 blur-3xl" />
      <div className="pointer-events-none fixed top-1/3 right-1/4 h-56 w-56 rounded-full bg-[#ffe8a3]/45 blur-3xl" />

      {/* Background twinkling stars & music sparkles */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {[
          { top: '12%', left: '10%', color: '#ff6fa5', size: 22, delay: '0s' },
          { top: '16%', right: '12%', color: '#b89aff', size: 24, delay: '0.55s' },
          { bottom: '15%', left: '13%', color: '#ffd166', size: 22, delay: '1.05s' },
          { bottom: '13%', right: '11%', color: '#70d6ff', size: 20, delay: '0.3s' },
          { top: '52%', left: '7%', color: '#ff8fb8', size: 16, delay: '1.4s' },
          { top: '46%', right: '7%', color: '#c084fc', size: 16, delay: '0.8s' },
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

      {/* Top-Left Navigation & Replay Intro Pills */}
      {phase === 'open' && (
        <div className="fixed top-3.5 left-3.5 z-40 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleBack}
            className="retro-btn flex cursor-pointer items-center gap-1.5 rounded-full bg-white/92 px-3.5 py-1.5 font-retro-mono text-[11px] font-bold text-[#5d2038] backdrop-blur-sm hover:bg-[#ffe4ef]"
            title="Quay lại chọn quà"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Chọn quà</span>
          </button>
          <button
            type="button"
            onClick={handleReplayIntro}
            className="retro-btn hidden cursor-pointer items-center gap-1 rounded-full bg-white/88 px-2.5 py-1.5 font-retro-mono text-[10.5px] font-bold text-[#6f2c7a] backdrop-blur-sm hover:bg-[#f3e8ff] sm:flex"
            title="Xem lại hiệu ứng mở Voice"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Xem lại</span>
          </button>
        </div>
      )}

      {/* MAIN RETRO STUDIO WINDOW CARD */}
      <div
        className={`relative z-10 my-auto w-full max-w-[430px] rounded-[5px] border-[3px] border-[#1e0b10] bg-[#6e101f] p-[7px] pt-0 shadow-[0_24px_56px_rgba(62,16,44,0.32)] transition-all duration-700 ${
          phase === 'open'
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-6 scale-94 opacity-0'
        }`}
      >
        {/* Title Bar */}
        <div className="flex h-8.5 items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full border border-[#1e0b10] ${
                isPlaying ? 'animate-pulse bg-[#ff4d88]' : 'bg-[#ffd166]'
              }`}
            />
            <span className="font-retro text-lg tracking-wider text-[#fce8ed]">
              Voice của Đạt
            </span>
          </div>
          <button
            type="button"
            onClick={handleBack}
            aria-label="Đóng"
            className="flex h-5 w-5 cursor-pointer items-center justify-center border border-[#1e0b10] bg-[#f4efe5] font-mono text-xs leading-none font-bold text-[#1e0b10] hover:bg-[#ffd6e6]"
          >
            ×
          </button>
        </div>

        {/* Inner Cream Paper Body */}
        <div className="retro-paper relative flex flex-col items-center border-2 border-[#1e0b10] px-5 pt-4 pb-6 sm:px-7">
          {/* Decorative Header Badge */}
          <div className="mb-1 inline-flex items-center gap-1.5 rounded-full border-2 border-[#5d2038] bg-gradient-to-r from-[#ffe4ef] to-[#f1e5ff] px-3 py-0.5 shadow-[0_2px_0_rgba(93,32,56,0.18)]">
            <PixelHeart filled color="#ff4d88" className="h-3 w-3" />
            <span className="font-retro-mono text-[9.5px] font-bold tracking-[0.12em] text-[#6e1f4d] uppercase">
              25/12 • Voice tâm sự
            </span>
            <PixelHeart filled color="#a855f7" className="h-3 w-3" />
          </div>

          {/* Main Requested Title: "Voice của Đạt" */}
          <h1 className="font-retro text-4xl leading-tight font-bold tracking-wide text-[#6e101f] sm:text-[44px]">
            Voice của Đạt
          </h1>

          {/* Framed Polaroid Photo of dat1.jpg with Pulsing Aurora Halo */}
          <div className="relative mt-3 mb-5 flex items-center justify-center">
            {/* Soft animated aurora halo pulsing strongly while audio plays */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-4 rounded-[20px] bg-gradient-to-br from-[#ff7aa8]/70 via-[#c084fc]/60 to-[#7ce8ff]/65 blur-xl transition-opacity duration-500 ${
                isPlaying ? 'animate-voice-halo opacity-100' : 'opacity-45'
              }`}
            />

            {/* Expanding acoustic ripple rings behind photo when playing */}
            {isPlaying && (
              <>
                <span
                  aria-hidden="true"
                  className="animate-voice-card-ring pointer-events-none absolute inset-0 rounded-[12px] border-2 border-[#ff6fa5]/75"
                />
                <span
                  aria-hidden="true"
                  className="animate-voice-card-ring pointer-events-none absolute inset-0 rounded-[12px] border-2 border-[#c084fc]/70"
                  style={{ animationDelay: '0.85s' }}
                />
              </>
            )}

            <div
              className={`relative w-[200px] rounded-[8px] border-[3px] border-[#1e0b10] bg-[#fffdf9] p-2.5 pb-3 shadow-[6px_8px_0_rgba(30,11,16,0.28)] transition-transform duration-500 sm:w-[218px] ${
                isPlaying ? 'rotate-0 scale-[1.03]' : '-rotate-2 hover:rotate-0'
              }`}
            >
              {/* Cute pastel striped washi tape */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3.5 left-1/2 z-20 h-5 w-20 -translate-x-1/2 rotate-2 border border-[#1e0b10]/25 shadow-sm"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, rgba(255,158,194,0.92), rgba(255,158,194,0.92) 6px, rgba(243,232,255,0.96) 6px, rgba(243,232,255,0.96) 12px)',
                }}
              />

              {/* Corner stickers */}
              <PixelStar
                color="#ffe066"
                size={22}
                className="animate-twinkle-star pointer-events-none absolute -top-3 -left-3 z-20"
              />
              <div className="pointer-events-none absolute -right-3 -bottom-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1e0b10] bg-[#f3e8ff] shadow-[0_2px_0_#1e0b10]">
                <Mic
                  className={`h-4 w-4 text-[#a855f7] ${isPlaying ? 'animate-bounce' : ''}`}
                />
              </div>

              {/* Photo container (aspect-[3/4] + object-[50%_54%] cleanly crops black bars of dat1.jpg) */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] border-2 border-[#1e0b10] bg-[#1e0b10]">
                <img
                  src={datFunnyPhoto}
                  alt="Voice của Đạt"
                  className="h-full w-full object-cover object-[50%_54%] transition-transform duration-700"
                  style={{
                    transform: isPlaying ? 'scale(1.06)' : 'scale(1.01)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Play Button + decorative sound-wave bars + seekable progress bar */}
          <div className="flex w-full flex-col items-center">
            <div className="flex items-center justify-center gap-3.5 sm:gap-4">
              {/* Left decorative sound waves */}
              <div className="flex h-11 items-center gap-[3.5px]" aria-hidden="true">
                {LEFT_BARS.map((ratio, idx) => (
                  <span
                    key={`l-${idx}`}
                    className={`w-[4px] rounded-full transition-colors duration-300 ${
                      isPlaying ? 'animate-voice-bar' : ''
                    }`}
                    style={
                      {
                        height: `${Math.round(12 + ratio * 28)}px`,
                        background: isPlaying
                          ? 'linear-gradient(to top, #ff4d88, #c084fc)'
                          : '#e6c8de',
                        '--vb-dur': `${(0.48 + (idx % 4) * 0.14).toFixed(2)}s`,
                        '--vb-delay': `${(idx * 0.08).toFixed(2)}s`,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>

              {/* Single Prominent Play Button */}
              <div className="relative flex items-center justify-center">
                {isPlaying && (
                  <span
                    aria-hidden="true"
                    className="animate-voice-btn-pulse pointer-events-none absolute -inset-2 rounded-full border-2 border-[#ff4d88]/75"
                  />
                )}
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? 'Tạm dừng' : 'Play'}
                  title={isPlaying ? 'Tạm dừng' : 'Play'}
                  className="retro-btn relative z-10 flex h-17 w-17 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#ff7aa8] via-[#ff4d88] to-[#a855f7] text-white shadow-[0_6px_0_#1e0b10,0_10px_28px_rgba(255,77,136,0.42)] hover:brightness-105 sm:h-19 sm:w-19"
                >
                  {isPlaying ? (
                    <Pause className="h-7 w-7 fill-current sm:h-8 sm:w-8" />
                  ) : (
                    <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
                  )}
                </button>
              </div>

              {/* Right decorative sound waves */}
              <div className="flex h-11 items-center gap-[3.5px]" aria-hidden="true">
                {RIGHT_BARS.map((ratio, idx) => (
                  <span
                    key={`r-${idx}`}
                    className={`w-[4px] rounded-full transition-colors duration-300 ${
                      isPlaying ? 'animate-voice-bar' : ''
                    }`}
                    style={
                      {
                        height: `${Math.round(12 + ratio * 28)}px`,
                        background: isPlaying
                          ? 'linear-gradient(to top, #c084fc, #ff4d88)'
                          : '#e6c8de',
                        '--vb-dur': `${(0.5 + (idx % 4) * 0.13).toFixed(2)}s`,
                        '--vb-delay': `${((RIGHT_BARS.length - idx) * 0.08).toFixed(2)}s`,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
            </div>

            {/* Seek bar (tua đi / tua lại) */}
            <div className="mt-4 flex w-full items-center gap-2.5 px-1">
              <span className="w-9 shrink-0 font-retro-mono text-[10.5px] font-bold text-[#6e101f]">
                {formatTime(currentTime)}
              </span>

              <input
                type="range"
                min={0}
                max={duration > 0 ? duration : 1}
                step={0.05}
                value={duration > 0 ? Math.min(currentTime, duration) : 0}
                onChange={(e) => handleSeek(Number(e.target.value))}
                disabled={duration <= 0}
                aria-label="Thanh tua voice"
                className="voice-seek-slider h-2.5 w-full cursor-pointer appearance-none rounded-full border-[1.5px] border-[#1e0b10] disabled:cursor-default disabled:opacity-60"
                style={{
                  background: `linear-gradient(to right, #ff4d88 0%, #a855f7 ${progressPct}%, #f5e6f2 ${progressPct}%, #f5e6f2 100%)`,
                }}
              />

              <span className="w-9 shrink-0 text-right font-retro-mono text-[10.5px] font-bold text-[#8c5a6c]">
                {formatTime(duration)}
              </span>
            </div>

            {errorMsg && (
              <p className="mt-3 rounded-full border border-[#9e1634]/30 bg-[#ffe0e6] px-3 py-1 font-retro-mono text-[10.5px] font-bold text-[#9e1634]">
                {errorMsg}
              </p>
            )}
          </div>

          {/* Corner pixel daisies matching other retro windows */}
          <div className="pointer-events-none absolute right-3 bottom-2 left-3 flex justify-between">
            <PixelDaisyCorner className="h-4 w-4" />
            <PixelDaisyCorner className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* GRAND STUDIO SOUNDWAVE OPENING CURTAIN EFFECT */}
      {phase !== 'open' && (
        <div
          key={introKey}
          aria-hidden="true"
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4 ${
            phase === 'fading' ? 'animate-voice-curtain-fade' : ''
          }`}
          style={{
            background:
              'radial-gradient(ellipse 78% 72% at 50% 48%, #4d194d 0%, #270e36 45%, #12061c 100%)',
          }}
        >
          {/* Soft aurora nebula clouds inside curtain */}
          <div className="pointer-events-none absolute top-1/4 left-1/4 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff4d88]/30 blur-3xl" />
          <div className="pointer-events-none absolute right-1/4 bottom-1/4 h-80 w-80 translate-x-1/2 translate-y-1/2 rounded-full bg-[#a855f7]/35 blur-3xl" />
          <div className="pointer-events-none absolute top-1/2 left-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7ce8ff]/20 blur-3xl" />

          {/* Concentric glowing acoustic ripple rings */}
          <span className="animate-voice-intro-ring absolute h-36 w-36 rounded-full border-[2.5px] border-[#ff85b3]/90 shadow-[0_0_28px_rgba(255,133,179,0.75)]" />
          <span
            className="animate-voice-intro-ring absolute h-36 w-36 rounded-full border-[2.5px] border-[#c084fc]/85 shadow-[0_0_28px_rgba(192,132,252,0.7)]"
            style={{ animationDelay: '0.32s' }}
          />
          <span
            className="animate-voice-intro-ring absolute h-36 w-36 rounded-full border-[2px] border-[#7ce8ff]/80 shadow-[0_0_24px_rgba(124,232,255,0.65)]"
            style={{ animationDelay: '0.64s' }}
          />

          {/* Floating radiating sparkles, hearts & musical notes */}
          <div className="pointer-events-none absolute inset-0">
            {burstParticles.map((p) => (
              <span
                key={p.id}
                className="absolute top-1/2 left-1/2 flex items-center justify-center font-bold"
                style={
                  {
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    color: p.color,
                    fontSize: `${p.size}px`,
                    '--vx': `${p.tx}px`,
                    '--vy': `${p.ty}px`,
                    '--vs': p.scale,
                    '--vr': `${p.rot}deg`,
                    animation: `voiceIntroShoot ${p.duration}s cubic-bezier(0.16, 1, 0.3, 1) ${p.delay}s forwards`,
                    opacity: 0,
                  } as React.CSSProperties
                }
              >
                {p.kind === 'sparkle' ? (
                  <FourPointSparkle
                    color={p.color}
                    className="h-full w-full drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]"
                  />
                ) : p.kind === 'heart' ? (
                  <PixelHeart filled color={p.color} className="h-full w-full" />
                ) : p.kind === 'note' ? (
                  <span className="drop-shadow-[0_0_8px_rgba(255,158,194,0.9)]">
                    {p.symbol}
                  </span>
                ) : (
                  <span
                    className="block h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: p.color,
                      boxShadow: `0 0 12px ${p.color}`,
                    }}
                  />
                )}
              </span>
            ))}
          </div>

          {/* Central levitating Mic Orb + Radial Spectrum Bars */}
          <div className="animate-voice-orb-pop relative flex h-48 w-48 items-center justify-center sm:h-56 sm:w-56">
            {/* Circular equalizer halo */}
            <div className="animate-disc-spin absolute inset-0" style={{ animationDuration: '9s' }}>
              {INTRO_RING_BARS.map((bar) => (
                <span
                  key={bar.id}
                  className="absolute top-1/2 left-1/2 flex h-0 w-0 items-end justify-center"
                  style={{
                    transform: `rotate(${bar.angle}deg) translateY(-74px)`,
                  }}
                >
                  <span
                    className="animate-voice-bar block w-[4px] origin-bottom rounded-full"
                    style={
                      {
                        height: `${bar.height}px`,
                        background:
                          bar.id % 2 === 0
                            ? 'linear-gradient(to top, #ff4d88, #ffe066)'
                            : 'linear-gradient(to top, #a855f7, #7ce8ff)',
                        '--vb-dur': `${(0.55 + (bar.id % 4) * 0.14).toFixed(2)}s`,
                        '--vb-delay': `${bar.delay}s`,
                        boxShadow: '0 0 10px rgba(255,158,194,0.75)',
                      } as React.CSSProperties
                    }
                  />
                </span>
              ))}
            </div>

            {/* Glowing Mic Sphere */}
            <div className="relative flex h-26 w-26 items-center justify-center rounded-full border-[3px] border-white/80 bg-gradient-to-br from-[#ff7aa8] via-[#ff4d88] to-[#9b51e0] shadow-[0_0_55px_rgba(255,105,180,0.85),inset_0_0_24px_rgba(255,255,255,0.45)] sm:h-30 sm:w-30">
              <Mic className="h-12 w-12 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)] sm:h-14 sm:w-14" />
            </div>
          </div>

          {/* Glowing Reveal Title: "Voice của Đạt" */}
          <div className="animate-voice-title-in mt-6 text-center">
            <p className="font-retro text-5xl font-bold tracking-wider text-white drop-shadow-[0_0_24px_rgba(255,122,168,0.95)] sm:text-6xl">
              Voice của Đạt
            </p>
            <div className="mx-auto mt-2 flex items-center justify-center gap-2">
              <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-transparent to-[#ff9ec2]" />
              <span className="font-retro-mono text-[11px] font-bold tracking-[0.22em] text-[#ffd6e8] uppercase">
                ♪ lắng nghe nha ♪
              </span>
              <span className="h-[2px] w-8 rounded-full bg-gradient-to-l from-transparent to-[#c084fc]" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
