import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import minhanhHtml from '../../minhanh.html?raw';
import { FourPointSparkle } from './PixelArt';
import { soundBox } from './musicBox';

interface ChristmasTreePageProps {
  onBack: () => void;
  onEnter?: () => void;
}

interface BurstParticle {
  id: number;
  kind: 'sparkle' | 'snow' | 'dot';
  color: string;
  size: number;
  tx: number;
  ty: number;
  scale: number;
  rot: number;
  delay: number;
  duration: number;
}

interface AmbientSnow {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
}

function seeded(n: number) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const ChristmasTreePage: React.FC<ChristmasTreePageProps> = ({
  onBack,
  onEnter,
}) => {
  const [introKey, setIntroKey] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [showMusicHint, setShowMusicHint] = useState(true);

  useEffect(() => {
    onEnter?.();
  }, [onEnter]);

  useEffect(() => {
    setShowIntro(true);
    const doneTimer = window.setTimeout(() => {
      setShowIntro(false);
    }, 2250);
    return () => window.clearTimeout(doneTimer);
  }, [introKey]);

  useEffect(() => {
    const hintTimer = window.setTimeout(() => {
      setShowMusicHint(false);
    }, 6500);
    return () => window.clearTimeout(hintTimer);
  }, []);

  const handleReplay = useCallback(() => {
    soundBox.christmasChime();
    setIntroKey((k) => k + 1);
  }, []);

  const burstParticles = useMemo<BurstParticle[]>(() => {
    const palette = ['#ffe39b', '#7ef7be', '#ffffff', '#9fd4ff', '#ffd166', '#ff9ec2'];
    return Array.from({ length: 38 }, (_, i) => {
      const angle = (i / 38) * Math.PI * 2 + (seeded(i + 5) - 0.5) * 0.22;
      const dist = 70 + seeded(i + 17) * 260;
      const kind: BurstParticle['kind'] =
        i % 3 === 0 ? 'sparkle' : i % 3 === 1 ? 'snow' : 'dot';
      return {
        id: i,
        kind,
        color: palette[i % palette.length],
        size:
          kind === 'sparkle'
            ? 14 + Math.round(seeded(i + 29) * 16)
            : kind === 'snow'
            ? 10 + Math.round(seeded(i + 37) * 10)
            : 5 + Math.round(seeded(i + 47) * 6),
        tx: Math.round(Math.cos(angle) * dist),
        ty: Math.round(Math.sin(angle) * dist),
        scale: 0.7 + seeded(i + 53) * 0.75,
        rot: Math.round((seeded(i + 67) - 0.5) * 320),
        delay: Number((0.46 + seeded(i + 79) * 0.24).toFixed(3)),
        duration: Number((0.95 + seeded(i + 89) * 0.55).toFixed(3)),
      };
    });
  }, []);

  const ambientSnow = useMemo<AmbientSnow[]>(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${Math.round(seeded(i + 101) * 96 + 2)}%`,
        size: 6 + Math.round(seeded(i + 113) * 10),
        duration: `${(10 + seeded(i + 127) * 10).toFixed(1)}s`,
        delay: `${(-seeded(i + 139) * 12).toFixed(1)}s`,
        sway: `${Math.round((seeded(i + 149) - 0.5) * 56)}px`,
        opacity: Number((0.28 + seeded(i + 157) * 0.42).toFixed(2)),
      })),
    []
  );

  return (
    <div
      className="fixed inset-0 z-20 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 40%, #14284b 0%, #081226 50%, #02050d 100%)',
      }}
    >
      {/* Live exact sendminhanh/minhanh.html rendered seamlessly */}
      <iframe
        title="Merry Christmas - Minh Anh"
        srcDoc={minhanhHtml}
        sandbox="allow-scripts allow-same-origin"
        allow="autoplay"
        className="animate-tree-frame-in h-full w-full border-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, #14284b 0%, #081226 50%, #02050d 100%)',
        }}
      />

      {/* Subtle ambient drifting starlight snow overlay (pointer-events-none!) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {ambientSnow.map((f) => (
          <span
            key={f.id}
            className="absolute top-0"
            style={
              {
                left: f.left,
                width: `${f.size}px`,
                height: `${f.size}px`,
                opacity: f.opacity,
                '--snow-x': f.sway,
                animation: `treeMagicDrift ${f.duration} linear ${f.delay} infinite`,
              } as React.CSSProperties
            }
          >
            <FourPointSparkle
              color={f.id % 3 === 0 ? '#ffe59c' : '#d8f1ff'}
              className="h-full w-full drop-shadow-[0_0_6px_rgba(255,235,170,0.6)]"
            />
          </span>
        ))}
      </div>

      {/* Subtle glowing top-left controls (never collides with minhanh.html #mute at top-right!) */}
      <div className="fixed top-3 left-3 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            soundBox.click();
            onBack();
          }}
          className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#c99a4a]/70 bg-[#081226]/75 px-3.5 py-1.5 font-retro-mono text-[11px] font-bold text-[#ffe3a1] shadow-[0_6px_20px_rgba(0,0,0,0.38)] backdrop-blur-md transition hover:scale-105 hover:bg-[#14284b]/90 active:scale-95"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Quay lại</span>
        </button>

        <button
          type="button"
          onClick={handleReplay}
          title="Xem lại hiệu ứng mở cây thông"
          className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#6ef0b4]/55 bg-[#081226]/70 px-3 py-1.5 font-retro-mono text-[11px] font-semibold text-[#a8ffd6] shadow-[0_6px_20px_rgba(0,0,0,0.35)] backdrop-blur-md transition hover:scale-105 hover:bg-[#10382e]/85 active:scale-95"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Hiệu ứng</span>
        </button>
      </div>

      {/* Gentle ephemeral hint to tap for Christmas music */}
      {showMusicHint && !showIntro && (
        <button
          type="button"
          onClick={() => setShowMusicHint(false)}
          className="animate-fade-in-up fixed top-3.5 left-1/2 z-30 -translate-x-1/2 cursor-pointer whitespace-nowrap rounded-full border border-[#ffe3a1]/45 bg-[#081226]/70 px-3.5 py-1 font-retro-mono text-[10.5px] font-medium text-[#ffe9b5] shadow-[0_4px_16px_rgba(0,0,0,0.32)] backdrop-blur-md transition hover:bg-[#14284b]/85 sm:text-[11px]"
        >
          Chạm vào cây thông để bật nhạc Noel ♪
        </button>
      )}

      {/* Cinematic Christmas Magic Entrance Sequence */}
      {showIntro && (
        <div
          key={introKey}
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
          aria-hidden="true"
        >
          {/* Midnight winter sky curtain that parts/dissolves smoothly */}
          <div
            className="animate-tree-curtain-reveal absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 68% at 50% 42%, rgba(28, 66, 98, 0.88) 0%, rgba(8, 18, 38, 0.96) 52%, rgba(2, 5, 13, 0.99) 100%)',
              animationDelay: '0.68s',
            }}
          />

          {/* Warm golden shooting star streaking to the tree's apex */}
          <div
            className="animate-tree-shooting-star absolute"
            style={{
              left: '50%',
              top: '14%',
              width: '120px',
              height: '4px',
              marginLeft: '-60px',
              borderRadius: '9999px',
              background:
                'linear-gradient(90deg, rgba(255,230,140,0) 0%, rgba(255,224,102,0.85) 65%, #ffffff 100%)',
              boxShadow: '0 0 18px rgba(255, 224, 102, 0.95)',
            }}
          />

          {/* Radiant golden star ignition right at the tree topper */}
          <div
            className="animate-tree-star-ignite absolute"
            style={{
              left: '50%',
              top: '14%',
              width: '148px',
              height: '148px',
              animationDelay: '0.48s',
              opacity: 0,
            }}
          >
            <FourPointSparkle
              color="#fff2b8"
              className="h-full w-full drop-shadow-[0_0_28px_rgba(255,214,102,1)]"
            />
          </div>

          {/* Concentric aurora magic shockwave rings */}
          <span
            className="animate-tree-aurora-ring absolute h-28 w-28 rounded-full border-2 border-[#ffe39b]"
            style={{
              left: '50%',
              top: '14%',
              animationDelay: '0.48s',
              opacity: 0,
              boxShadow:
                '0 0 32px rgba(255, 224, 120, 0.85), inset 0 0 24px rgba(255, 224, 120, 0.45)',
            }}
          />
          <span
            className="animate-tree-aurora-ring absolute h-24 w-24 rounded-full border-2 border-[#56f0a5]"
            style={{
              left: '50%',
              top: '14%',
              animationDelay: '0.62s',
              opacity: 0,
              boxShadow: '0 0 28px rgba(86, 240, 165, 0.78)',
            }}
          />

          {/* Explosive shower of sparkles, snowflakes & star dust */}
          {burstParticles.map((p) => (
            <span
              key={p.id}
              className="absolute"
              style={
                {
                  left: '50%',
                  top: '14%',
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  opacity: 0,
                  '--tx': `${p.tx}px`,
                  '--ty': `${p.ty}px`,
                  '--ts': p.scale,
                  '--tr': `${p.rot}deg`,
                  animation: `treeSparkShoot ${p.duration}s cubic-bezier(0.16, 1, 0.3, 1) ${p.delay}s forwards`,
                } as React.CSSProperties
              }
            >
              {p.kind === 'sparkle' ? (
                <FourPointSparkle
                  color={p.color}
                  className="h-full w-full drop-shadow-[0_0_8px_rgba(255,230,140,0.95)]"
                />
              ) : p.kind === 'snow' ? (
                <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]">
                  <path
                    d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"
                    stroke={p.color}
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <span
                  className="block h-full w-full rounded-full"
                  style={{
                    backgroundColor: p.color,
                    boxShadow: `0 0 12px ${p.color}`,
                  }}
                />
              )}
            </span>
          ))}

          {/* Floating calligraphy greeting that fades as the tree shines through */}
          <div
            className="animate-tree-title-fade absolute top-[44%] left-1/2 text-center whitespace-nowrap"
            style={{ opacity: 0, animationDelay: '0.32s' }}
          >
            <p
              className="font-script text-4xl font-bold text-[#ffe9ad] sm:text-6xl"
              style={{
                textShadow:
                  '0 0 24px rgba(255, 198, 92, 0.9), 0 0 48px rgba(46, 196, 123, 0.5)',
              }}
            >
              Merry Christmas
            </p>
            <p className="mt-1 font-retro-mono text-xs font-bold tracking-[0.22em] text-[#b4ffd8] uppercase sm:text-sm">
              Gửi tặng Minh Anh 🎄
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
