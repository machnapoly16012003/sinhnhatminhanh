import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gift } from 'lucide-react';
import { ControlDock } from '../components/ControlDock';
import { MessageDecor } from '../components/MessageDecor';
import { FlowerCanvas } from '../scene/FlowerCanvas';
import { BOUQUET_THEMES, type ThemeId } from '../scene/themes';
import { FourPointSparkle, PixelHeart } from './PixelArt';
import { soundBox } from './musicBox';

type BoxPhase = 'closed' | 'shaking' | 'opening' | 'revealed';

interface MysteryGiftPageProps {
  onBack: () => void;
  onRevealChange?: (revealed: boolean) => void;
}

interface BurstParticle {
  id: number;
  kind: 'heart' | 'sparkle' | 'petal' | 'dot';
  color: string;
  size: number;
  px: number;
  py: number;
  scale: number;
  rot: number;
  delay: number;
  duration: number;
}

function seeded(n: number) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Exact 3D point-cloud SDF flower bouquet page from sendminhanh/dat
 */
function FlowerBouquetView({
  onBack,
  onReplayBox,
}: {
  onBack: () => void;
  onReplayBox: () => void;
}) {
  const [themeId, setThemeId] = useState<ThemeId>('classic');
  const [autoRotate, setAutoRotate] = useState(true);
  const [showButterflies, setShowButterflies] = useState(true);
  const [bloomTrigger, setBloomTrigger] = useState(0);
  const [burstTrigger, setBurstTrigger] = useState(0);

  const theme = BOUQUET_THEMES[themeId];

  const handleSelectTheme = useCallback((id: ThemeId) => {
    setThemeId(id);
  }, []);

  const handleToggleRotate = useCallback(() => {
    setAutoRotate((prev) => !prev);
  }, []);

  const handleToggleButterflies = useCallback(() => {
    setShowButterflies((prev) => !prev);
  }, []);

  const handleReplayBloom = useCallback(() => {
    setBloomTrigger((n) => n + 1);
  }, []);

  const handleSendHearts = useCallback(() => {
    setBurstTrigger((n) => n + 1);
  }, []);

  // Gentle celebratory heart burst shortly after the bouquet opens
  useEffect(() => {
    const t = window.setTimeout(() => {
      setBurstTrigger((n) => n + 1);
    }, 900);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div
      className="fixed inset-0 z-20 h-screen w-screen overflow-hidden transition-colors duration-700"
      style={{
        background: `radial-gradient(ellipse 80% 70% at 50% 58%, ${theme.bgInner} 0%, ${theme.bgOuter} 78%)`,
      }}
    >
      {/* Subtle ambient vignette & halo */}
      <div className="scene-vignette pointer-events-none fixed inset-0 z-10" />

      {/* Delicate floating corner sparkle accents */}
      <div
        className="pointer-events-none fixed -top-24 -left-24 z-0 h-72 w-72 rounded-full opacity-30 blur-3xl transition-colors duration-700"
        style={{ background: theme.accentHex }}
      />
      <div
        className="pointer-events-none fixed -bottom-24 -right-24 z-0 h-72 w-72 rounded-full opacity-25 blur-3xl transition-colors duration-700"
        style={{ background: theme.accentHex }}
      />

      {/* Interactive 3D point-cloud SDF bouquet */}
      <FlowerCanvas
        theme={theme}
        autoRotate={autoRotate}
        showButterflies={showButterflies}
        bloomTrigger={bloomTrigger}
        burstTrigger={burstTrigger}
      />

      {/* Prominent glowing decorated headline: "Minh Anh dui lên nha !!!" */}
      <MessageDecor theme={theme} />

      {/* Subtle glassmorphic back & replay controls (top-left) */}
      <div className="fixed top-3.5 left-3.5 z-40 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            soundBox.click();
            onBack();
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[11px] font-semibold text-white/90 backdrop-blur-md transition hover:bg-white/15 active:scale-95"
          title="Quay lại chọn quà"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Chọn quà</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundBox.click();
            onReplayBox();
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-black/35 px-2.5 py-1.5 text-[11px] font-semibold text-white/80 backdrop-blur-md transition hover:bg-white/15 hover:text-white active:scale-95"
          title="Xem lại hiệu ứng mở hộp"
          aria-label="Xem lại hiệu ứng mở hộp"
        >
          <Gift className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Mở lại hộp</span>
        </button>
      </div>

      {/* Minimal sleek interactive controls */}
      <ControlDock
        activeTheme={theme}
        autoRotate={autoRotate}
        showButterflies={showButterflies}
        onSelectTheme={handleSelectTheme}
        onToggleRotate={handleToggleRotate}
        onToggleButterflies={handleToggleButterflies}
        onReplayBloom={handleReplayBloom}
        onSendHearts={handleSendHearts}
      />
    </div>
  );
}

export const MysteryGiftPage: React.FC<MysteryGiftPageProps> = ({
  onBack,
  onRevealChange,
}) => {
  const [phase, setPhase] = useState<BoxPhase>('closed');
  const [showVeil, setShowVeil] = useState(false);
  const [expandOrb, setExpandOrb] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    onRevealChange?.(phase === 'revealed');
  }, [phase, onRevealChange]);

  useEffect(() => {
    return () => {
      clearTimers();
      onRevealChange?.(false);
    };
  }, [clearTimers, onRevealChange]);

  const handleOpenBox = useCallback(() => {
    if (phase !== 'closed') return;
    clearTimers();
    soundBox.click();
    setPhase('shaking');

    // Step 1 -> 2: Lid pops off + light rays + fountain burst!
    const tOpen = window.setTimeout(() => {
      soundBox.bloom();
      setPhase('opening');
    }, 680);

    // Subtle celebration chord right as particles bloom outward
    const tChord = window.setTimeout(() => {
      soundBox.celebrate();
    }, 860);

    // Step 2 -> 2.5: Glowing orb blooms outward into cosmic transition veil
    const tOrb = window.setTimeout(() => {
      setExpandOrb(true);
    }, 1520);

    // Step 3: Mount the 3D flower bouquet scene under a dissolving veil
    const tReveal = window.setTimeout(() => {
      setShowVeil(true);
      setPhase('revealed');
    }, 2320);

    const tVeilDone = window.setTimeout(() => {
      setShowVeil(false);
    }, 3220);

    timersRef.current = [tOpen, tChord, tOrb, tReveal, tVeilDone];
  }, [phase, clearTimers]);

  const handleReplayBox = useCallback(() => {
    clearTimers();
    setExpandOrb(false);
    setShowVeil(false);
    setPhase('closed');
  }, [clearTimers]);

  // Burst fountain particles released when the lid flies open
  const burstParticles = useMemo<BurstParticle[]>(() => {
    const palette = [
      '#ff6fa5',
      '#ffd166',
      '#c77dff',
      '#ff9ec2',
      '#fff4b8',
      '#70d6ff',
      '#f472b6',
      '#ffffff',
    ];
    const kinds: BurstParticle['kind'][] = ['heart', 'sparkle', 'petal', 'dot'];
    return Array.from({ length: 36 }, (_, i) => {
      // Spread upward in a rich fountain arc (-165deg to -15deg)
      const angleDeg = -165 + (i / 35) * 150 + (seeded(i + 5) - 0.5) * 18;
      const rad = (angleDeg * Math.PI) / 180;
      const dist = 140 + seeded(i + 17) * 230;
      return {
        id: i,
        kind: kinds[i % kinds.length],
        color: palette[i % palette.length],
        size: 14 + Math.round(seeded(i + 29) * 18),
        px: Math.round(Math.cos(rad) * dist),
        py: Math.round(Math.sin(rad) * dist) - 30,
        scale: 0.75 + seeded(i + 41) * 0.75,
        rot: Math.round((seeded(i + 53) - 0.5) * 320),
        delay: Math.round(seeded(i + 67) * 180),
        duration: 1150 + Math.round(seeded(i + 79) * 450),
      };
    });
  }, []);

  if (phase === 'revealed') {
    return (
      <>
        <FlowerBouquetView onBack={onBack} onReplayBox={handleReplayBox} />
        {showVeil && (
          <div
            className="animate-mystery-veil-fade pointer-events-none fixed inset-0 z-50"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, #fff0f7 0%, #f5b3d6 32%, #4a1e5e 70%, #090616 100%)',
            }}
          />
        )}
      </>
    );
  }

  const isShaking = phase === 'shaking';
  const isOpening = phase === 'opening';

  return (
    <div
      className="animate-screen-in fixed inset-0 z-20 flex flex-col items-center justify-center overflow-hidden px-4 py-6"
      style={{
        background:
          'radial-gradient(ellipse 78% 74% at 50% 50%, #fff6fb 0%, #f3e0ff 46%, #d9c4ff 100%)',
      }}
    >
      {/* Dreamy pastel ambient glows */}
      <div className="pointer-events-none absolute -top-24 left-8 h-72 w-72 rounded-full bg-[#ffc2de]/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-8 h-80 w-80 rounded-full bg-[#b89aff]/55 blur-3xl" />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-all duration-700 sm:h-[420px] sm:w-[420px]"
        style={{
          background:
            isOpening
              ? 'radial-gradient(circle, rgba(255,224,130,0.85) 0%, rgba(255,105,180,0.55) 45%, transparent 72%)'
              : isShaking
                ? 'radial-gradient(circle, rgba(255,205,110,0.65) 0%, rgba(199,125,255,0.4) 50%, transparent 74%)'
                : 'radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(199,125,255,0.28) 55%, transparent 75%)',
          transform: isOpening
            ? 'translate(-50%, -50%) scale(1.45)'
            : isShaking
              ? 'translate(-50%, -50%) scale(1.18)'
              : 'translate(-50%, -50%) scale(1)',
        }}
      />

      {/* Twinkling stars & sparkles */}
      <div className="pointer-events-none absolute inset-0">
        {[
          { top: '12%', left: '12%', color: '#ff7aa8', size: 22, delay: '0s' },
          { top: '18%', right: '14%', color: '#ffd166', size: 20, delay: '0.5s' },
          { bottom: '16%', left: '14%', color: '#9d4edd', size: 22, delay: '1s' },
          { bottom: '15%', right: '12%', color: '#ff6fa5', size: 18, delay: '0.3s' },
          { top: '44%', left: '7%', color: '#ffbe0b', size: 16, delay: '1.3s' },
          { top: '52%', right: '9%', color: '#70d6ff', size: 18, delay: '0.7s' },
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

      {/* Heading */}
      <div
        className="relative z-20 mb-4 text-center transition-all duration-500 sm:mb-6"
        style={{
          opacity: isOpening ? 0.15 : 1,
          transform: isOpening ? 'translateY(-16px) scale(0.96)' : 'translateY(0)',
        }}
      >
        <div className="mx-auto mb-2 inline-flex items-center gap-2 rounded-full border-2 border-[#5d2038] bg-white/90 px-4 py-1 shadow-[0_3px_0_rgba(93,32,56,0.18)]">
          <PixelHeart filled color="#b07dff" className="h-3.5 w-3.5" />
          <span className="font-retro-mono text-[10px] font-bold tracking-[0.14em] text-[#6b2fa0] uppercase sm:text-[11px]">
            mystery_gift.box
          </span>
          <PixelHeart filled color="#b07dff" className="h-3.5 w-3.5" />
        </div>
        <h1 className="font-retro text-3xl leading-tight font-bold tracking-wide text-[#4b1a6e] sm:text-4xl">
          {isShaking ? 'Chuẩn bị mở ra rồi nè...' : 'Điều bất ngờ dành cho Minh Anh!'}
        </h1>
        <p className="mt-1 text-xs font-semibold text-[#7b4fa0] sm:text-[13px]">
          {isShaking
            ? 'Đếm ngược 3... 2... 1... ✨'
            : 'Chạm vào hộp quà  để mở ✨'}
        </p>
      </div>

      {/* Interactive Hero Gift Box Stage */}
      <div className="relative z-20 flex h-[280px] w-[300px] items-center justify-center sm:h-[320px] sm:w-[340px]">
        {/* Ground shadow under box */}
        <div
          className="pointer-events-none absolute bottom-6 left-1/2 h-6 w-48 -translate-x-1/2 rounded-full bg-[#3b1457]/25 blur-sm transition-all duration-300 sm:bottom-8 sm:w-56"
          style={{
            transform: isShaking
              ? 'translateX(-50%) scaleX(1.12)'
              : isOpening
                ? 'translateX(-50%) scaleX(0.92)'
                : 'translateX(-50%) scaleX(1)',
          }}
        />

        {/* Light Rays erupting up from inside when opened */}
        {isOpening && (
          <div className="pointer-events-none absolute bottom-[112px] left-1/2 h-[320px] w-[260px] -translate-x-1/2 overflow-visible sm:bottom-[128px] sm:h-[360px] sm:w-[300px]">
            <div
              className="animate-mystery-beam absolute bottom-0 left-1/2 h-full w-[170px]"
              style={{
                background:
                  'conic-gradient(from 156deg at 50% 100%, transparent 0deg, rgba(255,244,179,0.9) 12deg, rgba(255,130,190,0.8) 24deg, rgba(255,255,255,0.95) 36deg, rgba(199,125,255,0.75) 48deg, transparent 60deg)',
                filter: 'blur(4px)',
              }}
            />
          </div>
        )}

        {/* Confetti Hearts, Sparkles & Petals Fountain */}
        {isOpening && (
          <div className="pointer-events-none absolute top-[45%] left-1/2 z-30 h-0 w-0">
            {burstParticles.map((p) => (
              <div
                key={p.id}
                className="absolute top-0 left-0"
                style={
                  {
                    '--px': `${p.px}px`,
                    '--py': `${p.py}px`,
                    '--pscale': p.scale,
                    '--prot': `${p.rot}deg`,
                    animation: `mysteryBurstParticle ${p.duration}ms cubic-bezier(0.16, 0.84, 0.44, 1) ${p.delay}ms forwards`,
                  } as React.CSSProperties
                }
              >
                {p.kind === 'heart' && (
                  <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                )}
                {p.kind === 'sparkle' && (
                  <div style={{ width: `${p.size}px`, height: `${p.size}px` }}>
                    <FourPointSparkle
                      color={p.color}
                      className="h-full w-full drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]"
                    />
                  </div>
                )}
                {p.kind === 'petal' && (
                  <svg width={p.size} height={p.size * 0.72} viewBox="0 0 24 18" fill={p.color}>
                    <path d="M12 1 C20 1, 24 8, 22 14 C18 18, 6 18, 2 14 C0 8, 4 1, 12 1 Z" />
                  </svg>
                )}
                {p.kind === 'dot' && (
                  <span
                    className="block rounded-full"
                    style={{
                      width: `${Math.max(8, Math.round(p.size * 0.6))}px`,
                      height: `${Math.max(8, Math.round(p.size * 0.6))}px`,
                      backgroundColor: p.color,
                      boxShadow: `0 0 10px ${p.color}`,
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Clickable Mystery Gift Box */}
        <button
          type="button"
          onClick={handleOpenBox}
          disabled={phase !== 'closed'}
          aria-label="Mở hộp quà bí ẩn"
          className={`group relative flex h-[230px] w-[230px] items-center justify-center outline-none sm:h-[268px] sm:w-[268px] ${
            phase === 'closed'
              ? 'animate-mystery-float cursor-pointer transition-transform duration-200 hover:scale-105'
              : isShaking
                ? 'animate-mystery-shake cursor-default'
                : 'animate-mystery-recoil cursor-default'
          }`}
          style={{ transformOrigin: '50% 88%' }}
        >
          {/* Floating cute orbiting sparkles around closed box */}
          {phase === 'closed' && (
            <>
              <div className="animate-twinkle-star pointer-events-none absolute -top-1 left-4 h-7 w-7">
                <FourPointSparkle color="#ffbe0b" className="h-full w-full" />
              </div>
              <div
                className="animate-twinkle-star pointer-events-none absolute top-10 -right-1 h-6 w-6"
                style={{ animationDelay: '0.5s' }}
              >
                <FourPointSparkle color="#ff5c93" className="h-full w-full" />
              </div>
              <div
                className="animate-twinkle-star pointer-events-none absolute bottom-14 -left-2 h-5 w-5"
                style={{ animationDelay: '0.9s' }}
              >
                <FourPointSparkle color="#c77dff" className="h-full w-full" />
              </div>
            </>
          )}

          {/* Layered SVG Gift Box (lid separated from body so lid pops off!) */}
          <svg
            viewBox="0 0 220 220"
            className="h-full w-full overflow-visible drop-shadow-[0_14px_24px_rgba(75,26,110,0.28)]"
          >
            {/* Glowing inner crack when shaking / bright open interior when opening */}
            <defs>
              <linearGradient id="boxInnerGlow" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#ff4d88" />
                <stop offset="55%" stopColor="#ffe066" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
              <linearGradient id="boxBodyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#dfc0ff" />
                <stop offset="100%" stopColor="#b884f5" />
              </linearGradient>
              <linearGradient id="boxLidGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#cba0fc" />
                <stop offset="100%" stopColor="#9f60e8" />
              </linearGradient>
              <linearGradient id="ribbonGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff08a" />
                <stop offset="100%" stopColor="#ffc83b" />
              </linearGradient>
            </defs>

            {/* Open Box Interior Cavity (visible as lid lifts off) */}
            {(isShaking || isOpening) && (
              <ellipse
                cx="110"
                cy="104"
                rx="68"
                ry={isOpening ? '18' : '10'}
                fill="url(#boxInnerGlow)"
                stroke="#1e0b10"
                strokeWidth="4"
                opacity={isOpening ? 1 : 0.85}
              />
            )}

            {/* BOX BODY */}
            <g>
              {/* Main box body */}
              <rect
                x="38"
                y="102"
                width="144"
                height="94"
                rx="12"
                fill="url(#boxBodyGrad)"
                stroke="#1e0b10"
                strokeWidth="5.5"
              />
              {/* Soft side shine & shade */}
              <rect x="44" y="109" width="16" height="80" rx="6" fill="rgba(255,255,255,0.28)" />
              <rect x="160" y="109" width="16" height="80" rx="6" fill="rgba(55,15,95,0.16)" />

              {/* Subtle shadow cast by lid when closed */}
              {!isOpening && (
                <rect x="41" y="105" width="138" height="11" fill="rgba(45,10,75,0.18)" />
              )}

              {/* Vertical golden ribbon */}
              <rect
                x="94"
                y="102"
                width="32"
                height="94"
                fill="url(#ribbonGrad)"
                stroke="#1e0b10"
                strokeWidth="5"
              />
              <rect x="100" y="106" width="6" height="86" fill="rgba(255,255,255,0.45)" />

              {/* Horizontal pastel ribbon stripe */}
              <rect
                x="38"
                y="138"
                width="144"
                height="18"
                fill="url(#ribbonGrad)"
                stroke="#1e0b10"
                strokeWidth="4.5"
                opacity="0.96"
              />

              {/* Center Glowing Pink ? Emblem */}
              <circle
                cx="110"
                cy="147"
                r="24"
                fill="#ff4d88"
                stroke="#1e0b10"
                strokeWidth="5"
              />
              <circle cx="101" cy="138" r="5" fill="rgba(255,255,255,0.38)" />
              <text
                x="110"
                y="158"
                textAnchor="middle"
                fontSize="26"
                fontWeight="900"
                fill="#fff9db"
                fontFamily="'Press Start 2P', monospace"
              >
                ?
              </text>
            </g>

            {/* Glow seam right under lid while shaking */}
            {isShaking && (
              <rect
                x="34"
                y="98"
                width="152"
                height="10"
                rx="5"
                fill="#fff4b0"
                opacity="0.95"
                style={{ filter: 'blur(3px)' }}
              />
            )}

            {/* DETACHABLE LID + BOW (flies upward & rotates on open!) */}
            <g
              className={isOpening ? 'animate-mystery-lid-launch' : ''}
              style={{ transformOrigin: '110px 88px' }}
            >
              {/* Bow left loop */}
              <path
                d="M110 68 C82 22, 42 46, 78 72 Z"
                fill="url(#ribbonGrad)"
                stroke="#1e0b10"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              {/* Bow right loop */}
              <path
                d="M110 68 C138 22, 178 46, 142 72 Z"
                fill="url(#ribbonGrad)"
                stroke="#1e0b10"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              {/* Bow inner creases */}
              <path d="M98 63 C82 48, 70 52, 74 61" fill="none" stroke="#d98200" strokeWidth="3" strokeLinecap="round" />
              <path d="M122 63 C138 48, 150 52, 146 61" fill="none" stroke="#d98200" strokeWidth="3" strokeLinecap="round" />
              {/* Bow center knot */}
              <circle
                cx="110"
                cy="68"
                r="11"
                fill="#ffbe0b"
                stroke="#1e0b10"
                strokeWidth="4.5"
              />

              {/* Lid main slab */}
              <rect
                x="26"
                y="70"
                width="168"
                height="36"
                rx="10"
                fill="url(#boxLidGrad)"
                stroke="#1e0b10"
                strokeWidth="5.5"
              />
              {/* Lid top highlight */}
              <rect x="34" y="76" width="152" height="8" rx="4" fill="rgba(255,255,255,0.32)" />
              {/* Lid vertical ribbon strip */}
              <rect
                x="92"
                y="70"
                width="36"
                height="36"
                fill="url(#ribbonGrad)"
                stroke="#1e0b10"
                strokeWidth="5"
              />
              <rect x="99" y="74" width="6" height="28" fill="rgba(255,255,255,0.45)" />
            </g>
          </svg>
        </button>
      </div>

      {/* Bottom CTA button */}
      <div
        className="relative z-20 mt-4 flex flex-col items-center gap-2 transition-all duration-400 sm:mt-5"
        style={{
          opacity: phase === 'closed' ? 1 : 0,
          pointerEvents: phase === 'closed' ? 'auto' : 'none',
          transform: phase === 'closed' ? 'translateY(0)' : 'translateY(12px)',
        }}
      >
        <button
          type="button"
          onClick={handleOpenBox}
          className="retro-btn animate-pulse-soft flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#b07dff] via-[#ff5c93] to-[#ffb703] px-7 py-2.5 font-retro-mono text-xs font-bold tracking-wider text-white uppercase sm:text-sm"
        >
          <span>🎁</span>
          <span>Mở hộp quà ngay</span>
          <span>✨</span>
        </button>
      </div>

      {/* Expanding Cosmic Rose Transition Orb right before revealing the 3D Bouquet */}
      {expandOrb && (
        <div
          className="animate-mystery-core-glow pointer-events-none fixed top-1/2 left-1/2 z-50 h-44 w-44 rounded-full"
          style={{
            background:
              'radial-gradient(circle, #fff8fb 0%, #ffb3d9 28%, #9b4dca 58%, #0c071b 88%)',
            boxShadow: '0 0 80px 40px rgba(255, 130, 190, 0.7)',
          }}
        />
      )}
    </div>
  );
};
