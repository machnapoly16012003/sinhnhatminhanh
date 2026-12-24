import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FlowerSprite, LeafSprig, PixelHeart, type FlowerVariant } from './PixelArt';
import { soundBox } from './musicBox';

interface EnvelopeLoginProps {
  onUnlockStart: () => void;
  onUnlockComplete: () => void;
}

const PASSCODE = '2512';
const FLOWER_VARIANTS: FlowerVariant[] = ['sakura', 'daisy', 'rose', 'buttercup', 'lavender', 'bluebell'];

interface BurstFlower {
  id: number;
  variant: FlowerVariant;
  bx: string;
  by: string;
  scale: number;
  rot: string;
  delay: number;
  duration: number;
  size: number;
}

interface AmbientPetal {
  id: number;
  left: string;
  size: number;
  delay: string;
  dur: string;
  driftX: string;
  rot: string;
  color: string;
}

// Deterministic pseudo-random helper so animations stay stable across re-renders
function seededRand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export const EnvelopeLogin: React.FC<EnvelopeLoginProps> = ({ onUnlockStart, onUnlockComplete }) => {
  const [digits, setDigits] = useState<string[]>(['', '', '', '']);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shaking, setShaking] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'opening' | 'bursting' | 'clearing'>('idle');
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const unlockedRef = useRef(false);

  const ambientPetals = useMemo<AmbientPetal[]>(() => {
    const colors = ['#ffb3cc', '#ffd6e5', '#ffe599', '#e5ccff', '#ffffff'];
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${Math.round(seededRand(i + 1) * 96 + 2)}%`,
      size: 8 + Math.round(seededRand(i + 20) * 10),
      delay: `${(seededRand(i + 40) * 8).toFixed(2)}s`,
      dur: `${(9 + seededRand(i + 60) * 7).toFixed(2)}s`,
      driftX: `${Math.round((seededRand(i + 80) - 0.5) * 120)}px`,
      rot: `${Math.round(240 + seededRand(i + 100) * 320)}deg`,
      color: colors[i % colors.length],
    }));
  }, []);

  // Pre-compute 116 bursting flowers covering 100% of the screen radially in layered rings
  const burstFlowers = useMemo<BurstFlower[]>(() => {
    const list: BurstFlower[] = [];
    // Inner dense blanket (covers center completely)
    for (let i = 0; i < 28; i++) {
      const angle = (i / 28) * Math.PI * 2 + seededRand(i + 10) * 0.25;
      const dist = 6 + seededRand(i + 200) * 20;
      list.push({
        id: i,
        variant: FLOWER_VARIANTS[i % FLOWER_VARIANTS.length],
        bx: `${(Math.cos(angle) * dist).toFixed(1)}vw`,
        by: `${(Math.sin(angle) * dist).toFixed(1)}vh`,
        scale: 1.6 + seededRand(i + 300) * 1.4,
        rot: `${Math.round((seededRand(i + 400) - 0.5) * 360)}deg`,
        delay: seededRand(i + 500) * 0.35,
        duration: 0.9 + seededRand(i + 600) * 0.35,
        size: 72 + Math.round(seededRand(i + 700) * 38),
      });
    }
    // Mid screen carpet
    for (let i = 0; i < 42; i++) {
      const angle = (i / 42) * Math.PI * 2 + seededRand(i + 15) * 0.22;
      const dist = 24 + seededRand(i + 210) * 24;
      list.push({
        id: 28 + i,
        variant: FLOWER_VARIANTS[(i + 2) % FLOWER_VARIANTS.length],
        bx: `${(Math.cos(angle) * dist).toFixed(1)}vw`,
        by: `${(Math.sin(angle) * dist).toFixed(1)}vh`,
        scale: 1.85 + seededRand(i + 310) * 1.65,
        rot: `${Math.round((seededRand(i + 410) - 0.5) * 420)}deg`,
        delay: 0.08 + seededRand(i + 510) * 0.42,
        duration: 1.0 + seededRand(i + 610) * 0.4,
        size: 86 + Math.round(seededRand(i + 710) * 48),
      });
    }
    // Outer corners & edge coverage so not a single corner stays empty!
    for (let i = 0; i < 46; i++) {
      const angle = (i / 46) * Math.PI * 2 + seededRand(i + 25) * 0.2;
      const dist = 42 + seededRand(i + 220) * 26;
      list.push({
        id: 70 + i,
        variant: FLOWER_VARIANTS[(i + 4) % FLOWER_VARIANTS.length],
        bx: `${(Math.cos(angle) * dist).toFixed(1)}vw`,
        by: `${(Math.sin(angle) * dist).toFixed(1)}vh`,
        scale: 2.0 + seededRand(i + 320) * 1.8,
        rot: `${Math.round((seededRand(i + 420) - 0.5) * 480)}deg`,
        delay: 0.14 + seededRand(i + 520) * 0.45,
        duration: 1.05 + seededRand(i + 620) * 0.4,
        size: 98 + Math.round(seededRand(i + 720) * 54),
      });
    }
    return list;
  }, []);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const triggerUnlock = () => {
    if (unlockedRef.current) return;
    unlockedRef.current = true;
    setErrorMsg(null);
    soundBox.bloom();
    setPhase('opening');

    // Start flower burst right after flap lifts
    window.setTimeout(() => {
      setPhase('bursting');
    }, 340);

    // Mount Screen 2 behind the full-screen flower blanket
    window.setTimeout(() => {
      onUnlockStart();
      setPhase('clearing');
    }, 1780);

    // Clean unmount once blossoms finish parting/fading
    window.setTimeout(() => {
      onUnlockComplete();
    }, 2650);
  };

  const verifyCode = (code: string) => {
    if (code === PASSCODE) {
      triggerUnlock();
    } else {
      soundBox.error();
      setErrorMsg('Hong đúng rùi nè, thử lại nha 🥺');
      setShaking(true);
      window.setTimeout(() => {
        setShaking(false);
        setDigits(['', '', '', '']);
        inputRefs.current[0]?.focus();
      }, 480);
    }
  };

  const handleDigitChange = (index: number, raw: string) => {
    if (phase !== 'idle') return;
    const cleaned = raw.replace(/\D/g, '');
    if (!cleaned) {
      const next = [...digits];
      next[index] = '';
      setDigits(next);
      return;
    }

    // Handle paste of full 4-digit passcode
    if (cleaned.length > 1) {
      const chars = cleaned.slice(0, 4).split('');
      const next = ['', '', '', ''];
      chars.forEach((c, i) => {
        next[i] = c;
      });
      setDigits(next);
      setErrorMsg(null);
      if (chars.length === 4) {
        soundBox.click();
        window.setTimeout(() => verifyCode(next.join('')), 160);
      } else {
        inputRefs.current[Math.min(chars.length, 3)]?.focus();
      }
      return;
    }

    soundBox.click();
    const next = [...digits];
    next[index] = cleaned;
    setDigits(next);
    setErrorMsg(null);

    if (index < 3) {
      inputRefs.current[index + 1]?.focus();
    } else {
      const full = next.join('');
      if (full.length === 4) {
        window.setTimeout(() => verifyCode(full), 180);
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (phase !== 'idle') return;
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      const next = [...digits];
      next[index - 1] = '';
      setDigits(next);
    } else if (e.key === 'Enter') {
      const full = digits.join('');
      if (full.length === 4) verifyCode(full);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase !== 'idle') return;
    const full = digits.join('');
    if (full.length < 4) {
      soundBox.error();
      setErrorMsg('Nhập đủ 4 số nhé em ơi~');
      setShaking(true);
      window.setTimeout(() => setShaking(false), 450);
      return;
    }
    verifyCode(full);
  };

  const isOverlayClearing = phase === 'clearing';

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center overflow-hidden bg-pastel-gingham px-4"
      style={{
        transition: 'opacity 0.6s ease',
        opacity: phase === 'clearing' ? 0 : 1,
        pointerEvents: phase === 'clearing' ? 'none' : 'auto',
      }}
    >
      {/* Cute soft glowing ambient orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#ffd1e3]/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#e6d5ff]/60 blur-3xl" />
      <div className="pointer-events-none absolute top-1/4 right-10 h-52 w-52 rounded-full bg-[#fff1b8]/55 blur-3xl" />

      {/* Gently drifting pastel petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {ambientPetals.map((p) => (
          <span
            key={p.id}
            className="absolute -top-6 rounded-full opacity-80"
            style={
              {
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size * 0.72}px`,
                backgroundColor: p.color,
                borderRadius: '60% 40% 60% 40%',
                boxShadow: '0 2px 6px rgba(255, 130, 175, 0.25)',
                '--drift-x': p.driftX,
                '--rot': p.rot,
                animation: `petalDrift ${p.dur} linear ${p.delay} infinite`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Tiny cute sparkles in background */}
      <div className="pointer-events-none absolute inset-0">
        {[
          { top: '12%', left: '14%', color: '#ff8fb8', size: 16, delay: '0s' },
          { top: '18%', right: '16%', color: '#ffc93c', size: 18, delay: '0.7s' },
          { bottom: '16%', left: '12%', color: '#b592ff', size: 16, delay: '1.2s' },
          { bottom: '14%', right: '15%', color: '#ff6fa5', size: 20, delay: '0.4s' },
          { top: '52%', left: '8%', color: '#8ad8ff', size: 14, delay: '1.5s' },
          { top: '48%', right: '9%', color: '#ffd166', size: 15, delay: '0.9s' },
        ].map((s, idx) => (
          <svg
            key={idx}
            width={s.size}
            height={s.size}
            viewBox="0 0 24 24"
            className="animate-twinkle-star absolute"
            style={
              {
                top: s.top,
                left: s.left,
                right: s.right,
                bottom: s.bottom,
                '--tdel': s.delay,
              } as React.CSSProperties
            }
          >
            <path d="M12 0 L14.8 9.2 L24 12 L14.8 14.8 L12 24 L9.2 14.8 L0 12 L9.2 9.2 Z" fill={s.color} />
          </svg>
        ))}
      </div>

      {/* Main Envelope Composition */}
      <div className="relative z-10 flex w-full max-w-[460px] flex-col items-center">
        {/* Cute top greeting pill */}
        <div className="mb-5 flex items-center gap-2 rounded-full border-2 border-[#6e2440]/80 bg-white/85 px-4 py-1.5 shadow-[0_3px_0_rgba(110,36,64,0.22)] backdrop-blur-sm">
          <PixelHeart filled color="#ff4d88" className="h-3.5 w-3.5" />
          <span className="text-xs font-bold tracking-wider text-[#8c2d52] uppercase sm:text-[13px]">
            Gửi riêng cho Minh Anh
          </span>
          <PixelHeart filled color="#ff4d88" className="h-3.5 w-3.5" />
        </div>

        {/* Envelope + Surrounding Flower Garlands */}
        <div
          className={`perspective-1200 relative w-full ${shaking ? 'animate-envelope-shake' : 'animate-float-slow'}`}
          style={{
            transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
            transform: phase === 'opening' || phase === 'bursting' ? 'scale(1.04) translateY(8px)' : undefined,
          }}
        >
          {/* Decorative Flowers & Leaves around envelope */}
          {/* Top-left floral cluster */}
          <LeafSprig className="pointer-events-none absolute -top-9 -left-7 z-20 h-16 w-16 -rotate-12" />
          <FlowerSprite
            variant="sakura"
            className="animate-float-sway pointer-events-none absolute -top-7 -left-4 z-30 h-14 w-14 drop-shadow-md"
          />
          <FlowerSprite
            variant="daisy"
            className="pointer-events-none absolute -top-1 left-7 z-30 h-9 w-9 rotate-12 drop-shadow-sm"
          />
          <FlowerSprite
            variant="buttercup"
            className="pointer-events-none absolute top-6 -left-6 z-30 h-10 w-10 -rotate-12 drop-shadow-sm"
          />

          {/* Top-right floral cluster */}
          <LeafSprig flip className="pointer-events-none absolute -top-9 -right-7 z-20 h-16 w-16 rotate-12" />
          <FlowerSprite
            variant="rose"
            className="animate-float-sway pointer-events-none absolute -top-7 -right-4 z-30 h-13 w-13 drop-shadow-md"
            style={{ animationDelay: '0.8s' }}
          />
          <FlowerSprite
            variant="lavender"
            className="pointer-events-none absolute top-2 right-7 z-30 h-9 w-9 -rotate-12 drop-shadow-sm"
          />
          <FlowerSprite
            variant="bluebell"
            className="pointer-events-none absolute top-8 -right-5 z-30 h-9 w-9 rotate-12 drop-shadow-sm"
          />

          {/* Bottom-left floral cluster */}
          <LeafSprig className="pointer-events-none absolute -bottom-7 -left-6 z-30 h-14 w-14 rotate-[68deg]" />
          <FlowerSprite
            variant="lavender"
            className="pointer-events-none absolute -bottom-6 -left-4 z-30 h-13 w-13 drop-shadow-md"
          />
          <FlowerSprite
            variant="sakura"
            className="pointer-events-none absolute -bottom-5 left-8 z-30 h-10 w-10 rotate-45 drop-shadow-sm"
          />

          {/* Bottom-right floral cluster */}
          <LeafSprig flip className="pointer-events-none absolute -bottom-7 -right-6 z-30 h-14 w-14 -rotate-[68deg]" />
          <FlowerSprite
            variant="buttercup"
            className="pointer-events-none absolute -bottom-6 -right-3 z-30 h-12 w-12 drop-shadow-md"
          />
          <FlowerSprite
            variant="daisy"
            className="pointer-events-none absolute -bottom-5 right-8 z-30 h-10 w-10 -rotate-12 drop-shadow-sm"
          />
          <FlowerSprite
            variant="rose"
            className="pointer-events-none absolute right-20 -bottom-5 z-30 h-8 w-8 rotate-12 drop-shadow-sm"
          />

          {/* Soft glow behind envelope */}
          <div className="pointer-events-none absolute inset-4 rounded-3xl bg-[#ff9ec2]/45 blur-2xl" />

          {/* Envelope Outer Body */}
          <div
            className="relative mx-auto w-full overflow-visible rounded-2xl border-[3px] border-[#5d2038] bg-[#fff5ec] shadow-[0_14px_30px_rgba(140,45,82,0.18),0_5px_0_#5d2038]"
            style={{ minHeight: '292px' }}
          >
            {/* Inner letter card rising up when unlocked */}
            <div
              className="pointer-events-none absolute inset-x-4 top-3 z-[5] flex h-[230px] flex-col items-center justify-center rounded-xl border-2 border-[#d48ca4] bg-gradient-to-b from-[#fffdf9] to-[#fff0f5] shadow-inner"
              style={{
                transition: 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
                transform: phase === 'opening' || phase === 'bursting' ? 'translateY(-110px)' : 'translateY(0)',
              }}
            >
              <div className="flex items-center gap-2 text-[#d6336c]">
                <PixelHeart filled color="#ff4d88" className="h-5 w-5" />
                <span className="font-retro text-2xl tracking-wide">Happy Birthday!</span>
                <PixelHeart filled color="#ff4d88" className="h-5 w-5" />
              </div>
              <p className="mt-1 text-xs font-semibold text-[#9a4c68]">Đang mở bức thư bí mật...</p>
            </div>

            {/* Subtle envelope side & bottom fold lines (SVG background) */}
            <svg
              viewBox="0 0 420 290"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-[6] h-full w-full rounded-xl"
            >
              {/* Soft inner back tint */}
              <rect x="0" y="0" width="420" height="290" fill="#ffe7ee" />
              {/* Left triangle fold */}
              <polygon points="0,0 210,152 0,290" fill="#fff3e6" stroke="#d8a89c" strokeWidth="1.5" />
              {/* Right triangle fold */}
              <polygon points="420,0 210,152 420,290" fill="#ffefe0" stroke="#d8a89c" strokeWidth="1.5" />
              {/* Bottom fold */}
              <polygon points="0,290 210,138 420,290" fill="#fffaf3" stroke="#d3a094" strokeWidth="1.6" />
              {/* Delicate dashed stationery border inside */}
              <rect
                x="14"
                y="14"
                width="392"
                height="262"
                rx="10"
                fill="none"
                stroke="#f0b6c8"
                strokeWidth="1.4"
                strokeDasharray="6 5"
              />
            </svg>

            {/* 3D Top Flap of Envelope */}
            <div
              className="preserve-3d pointer-events-none absolute inset-x-0 top-0 z-[12] origin-top"
              style={{
                height: '150px',
                transition: 'transform 0.65s cubic-bezier(0.34, 1.35, 0.64, 1)',
                transform: phase === 'opening' || phase === 'bursting' ? 'rotateX(-178deg)' : 'rotateX(0deg)',
              }}
            >
              <svg
                viewBox="0 0 420 150"
                preserveAspectRatio="none"
                className="backface-hidden h-full w-full drop-shadow-[0_4px_4px_rgba(93,32,56,0.12)]"
              >
                <path
                  d="M0,12 Q0,0 12,0 L408,0 Q420,0 420,12 L218,142 Q210,148 202,142 Z"
                  fill="#ffd9e6"
                  stroke="#5d2038"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                {/* Delicate lace inner edge on flap */}
                <path
                  d="M20,10 L400,10 L210,132 Z"
                  fill="none"
                  stroke="rgba(255,255,255,0.72)"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
              </svg>
            </div>

            {/* Wax Seal cleanly centered on the top flap crest */}
            <div
              className="pointer-events-none absolute -top-5 left-1/2 z-[16]"
              style={{
                transition: 'opacity 0.25s ease, transform 0.3s ease',
                opacity: phase === 'opening' || phase === 'bursting' ? 0 : 1,
                transform:
                  phase === 'opening' || phase === 'bursting'
                    ? 'translate(-50%, -18px) scale(0.5)'
                    : 'translate(-50%, 0) scale(1)',
              }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#5d1329] bg-gradient-to-br from-[#ff6a98] to-[#c92252] shadow-[0_3px_0_#5d1329]">
                <PixelHeart filled color="#fff5f8" className="h-5 w-5" />
              </div>
            </div>

            {/* Passcode Card centered RIGHT inside the envelope */}
            <div
              className="relative z-[15] flex flex-col items-center px-5 pt-16 pb-6 sm:px-8"
              style={{
                transition: 'opacity 0.3s ease, transform 0.35s ease',
                opacity: phase === 'opening' || phase === 'bursting' ? 0 : 1,
                transform: phase === 'opening' || phase === 'bursting' ? 'scale(0.88)' : 'scale(1)',
              }}
            >
              <form
                onSubmit={handleSubmit}
                className="w-full max-w-[300px] rounded-2xl border-2 border-[#6e2440] bg-white/95 px-4 py-4 shadow-[0_5px_0_rgba(110,36,64,0.18)] backdrop-blur-sm"
              >
                <div className="mb-3 flex items-center justify-center gap-1.5">
                  <span className="text-[11px] font-bold tracking-[0.14em] text-[#8f2d52] uppercase">
                    Nhập Passcode
                  </span>
                </div>

                {/* 4 Passcode digit boxes */}
                <div className="flex items-center justify-center gap-2">
                  {[0, 1, 2, 3].map((idx) => (
                    <React.Fragment key={idx}>
                      <input
                        ref={(el) => {
                          inputRefs.current[idx] = el;
                        }}
                        type="password"
                        inputMode="numeric"
                        maxLength={4}
                        value={digits[idx]}
                        onChange={(e) => handleDigitChange(idx, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(idx, e)}
                        aria-label={`Chữ số mật khẩu thứ ${idx + 1}`}
                        className="h-12 w-11 rounded-xl border-2 border-[#6e2440] bg-[#fff5f9] text-center font-retro-mono text-xl font-bold text-[#6e1c3b] shadow-[inset_0_2px_0_rgba(255,255,255,0.9),0_2px_0_rgba(110,36,64,0.2)] outline-none transition-all focus:-translate-y-0.5 focus:border-[#ff4d88] focus:bg-white focus:ring-2 focus:ring-[#ff9ec2]/70"
                      />
                      {idx === 1 && (
                        <PixelHeart filled color="#ff7aa8" className="mx-0.5 h-3.5 w-3.5 shrink-0 opacity-80" />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Tiny cute hint right below passcode box */}
                <p className="mt-2.5 text-center text-[9.5px] font-medium tracking-wide text-[#b06d86]">
                  pass là sinh nhật em
                </p>

                {/* Error message (if wrong) */}
                {errorMsg && (
                  <p className="mt-1.5 text-center text-[11px] font-bold text-[#d6336c]">{errorMsg}</p>
                )}

                {/* Open button */}
                <button
                  type="submit"
                  className="retro-btn mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff7aa8] via-[#ff5c93] to-[#ff7aa8] py-2 text-xs font-bold tracking-wider text-white uppercase"
                >
                  <span>Mở thư</span>
                  <span aria-hidden="true">🌸</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom tiny caption */}
        <p className="mt-6 text-center text-[11px] font-semibold tracking-wide text-[#a35a76]/80">
          Gợi ý nhỏ xíu: 4 chữ số ngày &amp; tháng 💌
        </p>
      </div>

      {/* FULL-SCREEN FLOWER BURST OVERLAY */}
      {(phase === 'bursting' || phase === 'clearing') && (
        <div
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          style={{
            animation: isOverlayClearing ? 'flowerScreenFadeOut 0.85s ease forwards' : undefined,
          }}
        >
          {/* Soft pink-cream flash backdrop so zero gaps peek through */}
          <div
            className="absolute inset-0 bg-[#ffeaf2]"
            style={{
              transition: 'opacity 0.55s ease 0.35s',
              opacity: phase === 'bursting' ? 0.92 : 0,
            }}
          />
          {burstFlowers.map((f) => (
            <div
              key={f.id}
              className="absolute top-1/2 left-1/2"
              style={
                {
                  width: `${f.size}px`,
                  height: `${f.size}px`,
                  '--bx': f.bx,
                  '--by': f.by,
                  '--bscale': f.scale,
                  '--brot': f.rot,
                  animation: `flowerBurst ${f.duration}s cubic-bezier(0.16, 1, 0.3, 1) ${f.delay}s both`,
                } as React.CSSProperties
              }
            >
              <FlowerSprite variant={f.variant} className="h-full w-full drop-shadow-sm" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
