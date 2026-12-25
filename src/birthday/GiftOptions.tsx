import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FourPointSparkle,
  PixelCamera,
  PixelChristmasTree,
  PixelDaisyCorner,
  PixelHeart,
  PixelLetter,
  PixelMysteryBox,
  PixelVinyl,
  PixelVoiceRecorder,
} from './PixelArt';
import { soundBox } from './musicBox';

type OptionId = 'music' | 'camera' | 'tamsu' | 'letter' | 'tree' | 'mystery';

interface GiftOptionItem {
  id: OptionId;
  label: string;
  subtitle: string;
  modalTitle: string;
  modalDesc: string;
  badgeColor: string;
  ringColor: string;
  icon: React.ReactNode;
  angleDeg: number;
}

const GIFT_OPTIONS: GiftOptionItem[] = [
  {
    id: 'music',
    label: 'Đĩa nhạc',
    subtitle: 'Songs for you • 5 bài ♪',
    modalTitle: 'dia_nhac_2512.playlist',
    modalDesc: '5 bài hát Đạt chọn lọc riêng dành tặng Minh Anh.',
    badgeColor: '#ffe0ec',
    ringColor: '#ff70a6',
    icon: <PixelVinyl className="h-11 w-11 sm:h-15 sm:w-15" />,
    angleDeg: -90,
  },
  {
    id: 'camera',
    label: 'Máy ảnh',
    subtitle: 'Lời của Đạt 🎙️',
    modalTitle: 'loi_cua_dat.voice',
    modalDesc: 'Ảnh và lời nhắn đặc biệt của Đạt dành riêng cho Minh Anh.',
    badgeColor: '#e0f4ff',
    ringColor: '#56b4f5',
    icon: <PixelCamera className="h-11 w-11 sm:h-15 sm:w-15" />,
    angleDeg: -30,
  },
  {
    id: 'tamsu',
    label: 'Voice',
    subtitle: 'Voice của Đạt 🎙️',
    modalTitle: 'Voice của Đạt',
    modalDesc: 'Một đoạn ghi âm đặc biệt từ Đạt dành riêng cho Minh Anh nè.',
    badgeColor: '#fde4f3',
    ringColor: '#c084fc',
    icon: <PixelVoiceRecorder className="h-11 w-11 sm:h-15 sm:w-15" />,
    angleDeg: 30,
  },
  {
    id: 'tree',
    label: 'Cây thông',
    subtitle: 'Thiệp Giáng Sinh 🎄✨',
    modalTitle: 'cay_thong_noel.html',
    modalDesc: 'Một cây thông Noel lung linh ánh vàng được dệt từ tên Minh Anh cùng tuyết rơi và nhạc chuông Giáng Sinh.',
    badgeColor: '#dffaf0',
    ringColor: '#2ec47b',
    icon: <PixelChristmasTree className="h-12 w-12 sm:h-16 sm:w-16" />,
    angleDeg: 90,
  },
  {
    id: 'letter',
    label: 'Lá thư',
    subtitle: 'Lời chúc từ mọi người 💌',
    modalTitle: 'loi_chuc_2512.letter',
    modalDesc: 'Những lời chúc đặc biệt từ Duy, Hồng Phúc, Thanh Trí và em của Đạt gửi tặng Minh Anh.',
    badgeColor: '#fff1d9',
    ringColor: '#ff9f43',
    icon: <PixelLetter className="h-11 w-11 sm:h-15 sm:w-15" />,
    angleDeg: 150,
  },
  {
    id: 'mystery',
    label: 'Hộp bí ẩn',
    subtitle: 'Điều bất ngờ cuối cùng',
    modalTitle: 'mystery_gift.box',
    modalDesc: 'Suỵt! Bên trong chiếc hộp tím này là một điều bất ngờ đặc biệt đang chờ em mở khóa đó\u00a0nha\u00a0✨',
    badgeColor: '#f1e5ff',
    ringColor: '#b07dff',
    icon: <PixelMysteryBox className="h-11 w-11 sm:h-15 sm:w-15" />,
    angleDeg: 210,
  },
];

interface ClickBurstParticle {
  id: number;
  kind: 'sparkle' | 'star' | 'snow' | 'dot' | 'note' | 'heart';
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

function seeded(n: number) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface GiftOptionsProps {
  onOpenMystery: () => void;
  onOpenCamera: () => void;
  onOpenVoiceNote: () => void;
  onOpenLetter: () => void;
  onOpenMusic: () => void;
  onOpenTree: () => void;
}

export const GiftOptions: React.FC<GiftOptionsProps> = ({
  onOpenMystery,
  onOpenCamera,
  onOpenVoiceNote,
  onOpenLetter,
  onOpenMusic,
  onOpenTree,
}) => {
  const [hoveredId, setHoveredId] = useState<OptionId | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [selected, setSelected] = useState<GiftOptionItem | null>(null);
  const [treeBurstOrigin, setTreeBurstOrigin] = useState<{ x: number; y: number } | null>(null);
  const [voiceBurstOrigin, setVoiceBurstOrigin] = useState<{ x: number; y: number } | null>(null);
  const treeTimerRef = useRef<number | null>(null);
  const voiceTimerRef = useRef<number | null>(null);

  const isTreeOpening = treeBurstOrigin !== null;
  const isVoiceOpening = voiceBurstOrigin !== null;
  const isOpeningPortal = isTreeOpening || isVoiceOpening;
  const orbitStopped = isPaused || hoveredId !== null || selected !== null || isOpeningPortal;

  useEffect(() => {
    return () => {
      if (treeTimerRef.current !== null) {
        window.clearTimeout(treeTimerRef.current);
      }
      if (voiceTimerRef.current !== null) {
        window.clearTimeout(voiceTimerRef.current);
      }
    };
  }, []);

  const burstParticles = useMemo<ClickBurstParticle[]>(() => {
    const colors = ['#ffe066', '#56f0a5', '#fff8d6', '#7ce8ff', '#ff85b3', '#ffffff'];
    return Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2 + (seeded(i + 7) - 0.5) * 0.25;
      const dist = 78 + seeded(i + 19) * 145;
      const kind: ClickBurstParticle['kind'] =
        i % 4 === 0 ? 'sparkle' : i % 4 === 1 ? 'snow' : i % 4 === 2 ? 'star' : 'dot';
      return {
        id: i,
        kind,
        color: colors[i % colors.length],
        size: kind === 'sparkle' ? 18 + Math.round(seeded(i + 31) * 10) : 10 + Math.round(seeded(i + 43) * 8),
        tx: Math.round(Math.cos(angle) * dist),
        ty: Math.round(Math.sin(angle) * dist),
        scale: 0.75 + seeded(i + 59) * 0.65,
        rot: Math.round((seeded(i + 71) - 0.5) * 320),
        delay: Number((seeded(i + 83) * 0.1).toFixed(3)),
        duration: Number((0.55 + seeded(i + 97) * 0.25).toFixed(3)),
      };
    });
  }, []);

  const voiceBurstParticles = useMemo<ClickBurstParticle[]>(() => {
    const colors = ['#ff7aa8', '#c084fc', '#ffe066', '#7ce8ff', '#ff9ec2', '#ffffff'];
    return Array.from({ length: 30 }, (_, i) => {
      const angle = (i / 30) * Math.PI * 2 + (seeded(i + 15) - 0.5) * 0.25;
      const dist = 82 + seeded(i + 27) * 165;
      const kind: ClickBurstParticle['kind'] =
        i % 5 === 0 ? 'note' : i % 4 === 0 ? 'heart' : i % 3 === 0 ? 'sparkle' : 'dot';
      return {
        id: i,
        kind,
        symbol: i % 2 === 0 ? '♪' : '♫',
        color: colors[i % colors.length],
        size:
          kind === 'note'
            ? 20 + Math.round(seeded(i + 33) * 10)
            : kind === 'sparkle'
            ? 16 + Math.round(seeded(i + 41) * 10)
            : 12 + Math.round(seeded(i + 51) * 6),
        tx: Math.round(Math.cos(angle) * dist),
        ty: Math.round(Math.sin(angle) * dist),
        scale: 0.78 + seeded(i + 63) * 0.65,
        rot: Math.round((seeded(i + 77) - 0.5) * 160),
        delay: Number((seeded(i + 89) * 0.1).toFixed(3)),
        duration: Number((0.58 + seeded(i + 101) * 0.26).toFixed(3)),
      };
    });
  }, []);

  const handleTreeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isOpeningPortal) return;
    soundBox.christmasChime();
    const rect = e.currentTarget.getBoundingClientRect();
    setTreeBurstOrigin({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
    treeTimerRef.current = window.setTimeout(() => {
      onOpenTree();
    }, 680);
  };

  const handleVoiceClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isOpeningPortal) return;
    soundBox.voiceChime();
    const rect = e.currentTarget.getBoundingClientRect();
    setVoiceBurstOrigin({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
    voiceTimerRef.current = window.setTimeout(() => {
      onOpenVoiceNote();
    }, 700);
  };

  return (
    <div
      className="animate-screen-in fixed inset-0 z-20 flex flex-col items-center justify-center overflow-hidden px-4 py-6"
      style={{
        background:
          'radial-gradient(ellipse 75% 75% at 50% 48%, #fff8fb 0%, #fce8f2 45%, #f0e3ff 100%)',
      }}
    >
      {/* Subtle dreamy pastel ambient glows */}
      <div className="pointer-events-none absolute -top-24 left-10 h-72 w-72 rounded-full bg-[#ffd1e6]/55 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-[#d8c4ff]/55 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 h-48 w-48 rounded-full bg-[#fff2b8]/45 blur-3xl" />

      {/* Background twinkling stars & sparkles */}
      <div className="pointer-events-none absolute inset-0">
        {[
          { top: '10%', left: '12%', color: '#ff8fb8', size: 22, delay: '0s' },
          { top: '16%', right: '14%', color: '#ffd166', size: 20, delay: '0.6s' },
          { bottom: '15%', left: '15%', color: '#b89aff', size: 24, delay: '1.1s' },
          { bottom: '14%', right: '12%', color: '#70d6ff', size: 18, delay: '0.3s' },
          { top: '46%', left: '8%', color: '#ffbe0b', size: 16, delay: '1.5s' },
          { top: '54%', right: '8%', color: '#ff6fa5', size: 18, delay: '0.8s' },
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
        {/* Proper positioned tiny dots */}
        {[
          { top: '14%', left: '18%', bg: '#ff9ec2' },
          { top: '22%', right: '20%', bg: '#c7a4ff' },
          { bottom: '20%', left: '20%', bg: '#ffd166' },
          { bottom: '18%', right: '18%', bg: '#8ecae6' },
          { top: '60%', left: '11%', bg: '#98e2c6' },
          { top: '40%', right: '11%', bg: '#ffb3c6' },
        ].map((d, i) => (
          <span
            key={i}
            className="animate-twinkle-star absolute h-3 w-3 rounded-full opacity-75"
            style={{
              top: d.top,
              left: d.left,
              right: d.right,
              bottom: d.bottom,
              backgroundColor: d.bg,
              animationDelay: `${i * 0.55}s`,
            }}
          />
        ))}
      </div>

      {/* Heading */}
      <div className="relative z-10 mb-2 shrink-0 text-center sm:mb-3">
        <div className="mx-auto mb-1.5 inline-flex items-center gap-2 rounded-full border-2 border-[#5d2038] bg-white/90 px-4 py-1 shadow-[0_3px_0_rgba(93,32,56,0.18)]">
          <PixelHeart filled color="#ff4d88" className="h-3.5 w-3.5" />
          <span className="font-retro-mono text-[10px] font-bold tracking-[0.14em] text-[#8c2d52] uppercase sm:text-[11px]">
            6 Món Quà Sinh Nhật
          </span>
          <PixelHeart filled color="#ff4d88" className="h-3.5 w-3.5" />
        </div>
        <h1 className="font-retro text-3xl leading-tight font-bold tracking-wide text-[#5d1a35] sm:text-4xl">
          Minh Anh chọn một nha!
        </h1>
        <p className="mt-0.5 text-xs font-semibold text-[#9a5c76] sm:text-[13px]">
          Chạm vào biểu tượng đang xoay vòng tròn để mở nha ✨
        </p>
      </div>

      {/* Circular Orbit Stage — reserves FULL outer diameter so nothing overlaps header/footer! */}
      <div className="relative z-10 flex h-[356px] w-[356px] shrink-0 items-center justify-center sm:h-[444px] sm:w-[444px]">
        {/* Soft dashed circular halo ring */}
        <div className="pointer-events-none absolute h-[232px] w-[232px] rounded-full border-[3px] border-dashed border-[#e8a4c2] bg-white/25 shadow-[0_0_55px_rgba(255,150,200,0.32)] sm:h-[300px] sm:w-[300px]" />
        <div className="pointer-events-none absolute h-[160px] w-[160px] rounded-full border border-[#d6b3ff]/70 sm:h-[212px] sm:w-[212px]" />

        {/* Center Cute Emblem */}
        <div className="pointer-events-none relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-full border-[3px] border-[#5d2038] bg-gradient-to-b from-[#fffdf9] to-[#ffe6f0] shadow-[0_6px_0_rgba(93,32,56,0.22),0_0_24px_rgba(255,120,175,0.4)] sm:h-25 sm:w-25">
          <PixelHeart filled color="#ff4d88" className="animate-heart-bob h-5 w-5 sm:h-7 sm:w-7" />
          <span className="mt-1 font-pixel-title text-[8px] tracking-tight text-[#7a2042] sm:text-[9.5px]">
            25/12
          </span>
          <span className="mt-0.5 text-[8px] font-bold text-[#a85576] sm:text-[8.5px]">Noeliuuoiiii</span>
        </div>

        {/* Spinning Orbit Container */}
        <div
          className={`orbit-ring absolute h-[232px] w-[232px] sm:h-[300px] sm:w-[300px] ${
            orbitStopped ? 'orbit-paused' : ''
          }`}
        >
          {GIFT_OPTIONS.map((opt) => {
            const isHovered = hoveredId === opt.id;
            const isTree = opt.id === 'tree';
            const isVoice = opt.id === 'tamsu';
            const rad = (opt.angleDeg * Math.PI) / 180;
            const leftPct = 50 + Math.cos(rad) * 50;
            const topPct = 50 + Math.sin(rad) * 50;

            return (
              <div
                key={opt.id}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              >
                {/* Counter-rotating wrapper keeps each button ALWAYS upright! */}
                <div className="orbit-item-upright">
                  <button
                    type="button"
                    disabled={isOpeningPortal}
                    onMouseEnter={() => setHoveredId(opt.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(opt.id)}
                    onBlur={() => setHoveredId(null)}
                    onClick={(e) => {
                      if (opt.id === 'tree') {
                        handleTreeClick(e);
                        return;
                      }
                      if (opt.id === 'tamsu') {
                        handleVoiceClick(e);
                        return;
                      }
                      soundBox.click();
                      if (opt.id === 'mystery') {
                        onOpenMystery();
                      } else if (opt.id === 'camera') {
                        onOpenCamera();
                      } else if (opt.id === 'letter') {
                        onOpenLetter();
                      } else if (opt.id === 'music') {
                        onOpenMusic();
                      } else {
                        setSelected(opt);
                      }
                    }}
                    className="group relative flex cursor-pointer flex-col items-center outline-none"
                    aria-label={opt.label}
                  >
                    {/* Extra festive halo shimmer on the Christmas Tree option */}
                    {isTree && (
                      <>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-2 h-22 w-22 rounded-full transition-opacity duration-300 sm:h-28 sm:w-28"
                          style={{
                            background:
                              'radial-gradient(circle, rgba(255,224,102,0.52) 0%, rgba(46,196,123,0.28) 52%, transparent 74%)',
                            opacity: isHovered || isTreeOpening ? 1 : 0.48,
                            filter: 'blur(5px)',
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className="animate-twinkle-star pointer-events-none absolute -top-2 -right-2 z-20 h-4 w-4 sm:h-5 sm:w-5"
                        >
                          <FourPointSparkle color="#ffd166" className="h-full w-full drop-shadow-[0_0_6px_rgba(255,209,102,0.9)]" />
                        </span>
                      </>
                    )}

                    {/* Extra dreamy rose-violet aura shimmer on the Voice option */}
                    {isVoice && (
                      <>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-2 h-22 w-22 rounded-full transition-opacity duration-300 sm:h-28 sm:w-28"
                          style={{
                            background:
                              'radial-gradient(circle, rgba(255,122,168,0.58) 0%, rgba(192,132,252,0.34) 52%, transparent 74%)',
                            opacity: isHovered || isVoiceOpening ? 1 : 0.52,
                            filter: 'blur(5px)',
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className="animate-twinkle-star pointer-events-none absolute -top-2 -right-2 z-20 h-4 w-4 sm:h-5 sm:w-5"
                        >
                          <FourPointSparkle color="#ff7aa8" className="h-full w-full drop-shadow-[0_0_6px_rgba(255,122,168,0.95)]" />
                        </span>
                      </>
                    )}

                    {/* Glowing ring badge */}
                    <div
                      className={`relative z-10 flex h-17 w-17 items-center justify-center rounded-full border-[3px] border-[#1e0b10] transition-all duration-200 sm:h-24 sm:w-24 ${
                        (isTree && isTreeOpening) || (isVoice && isVoiceOpening) ? 'animate-tree-badge-pop' : ''
                      }`}
                      style={{
                        background: isTree
                          ? 'radial-gradient(circle at 35% 28%, #f4fff9 0%, #c8f7df 60%, #9ee8c5 100%)'
                          : isVoice
                          ? 'radial-gradient(circle at 32% 28%, #fff5fa 0%, #ffd6eb 58%, #ead4ff 100%)'
                          : opt.badgeColor,
                        transform:
                          (isTree && isTreeOpening) || (isVoice && isVoiceOpening)
                            ? undefined
                            : isHovered
                            ? 'scale(1.15) translateY(-5px)'
                            : 'scale(1)',
                        boxShadow: isHovered
                          ? isTree
                            ? `0 8px 0 #1e0b10, 0 0 0 6px #ffd16677, 0 0 28px rgba(46,196,123,0.55), 0 12px 26px rgba(20,60,40,0.28)`
                            : isVoice
                            ? `0 8px 0 #1e0b10, 0 0 0 6px #c084fc77, 0 0 28px rgba(255,77,136,0.52), 0 12px 26px rgba(93,24,80,0.28)`
                            : `0 8px 0 #1e0b10, 0 0 0 6px ${opt.ringColor}55, 0 12px 26px rgba(93,32,56,0.28)`
                          : isTree
                          ? '0 5px 0 #1e0b10, 0 0 18px rgba(46,196,123,0.34), 0 8px 18px rgba(20,60,40,0.16)'
                          : isVoice
                          ? '0 5px 0 #1e0b10, 0 0 18px rgba(255,105,180,0.36), 0 8px 18px rgba(93,24,80,0.18)'
                          : '0 5px 0 #1e0b10, 0 8px 18px rgba(93,32,56,0.14)',
                      }}
                    >
                      {opt.icon}
                    </div>

                    {/* Label pill right underneath icon */}
                    <span
                      className={`relative z-10 mt-1.5 whitespace-nowrap rounded-full border-2 border-[#1e0b10] px-2 py-0.5 font-retro-mono text-[9.5px] font-bold shadow-[0_2px_0_#1e0b10] transition-all duration-200 sm:px-2.5 sm:text-[11px] ${
                        isTree
                          ? 'bg-gradient-to-r from-[#fffdf0] to-[#e4fff2] text-[#115e3b]'
                          : isVoice
                          ? 'bg-gradient-to-r from-[#fff0f7] to-[#f3e8ff] text-[#6e1f60]'
                          : 'bg-white text-[#3d1526]'
                      }`}
                      style={{
                        transform: isHovered ? 'scale(1.06)' : 'scale(1)',
                      }}
                    >
                      {isTree ? '🎄 Cây thông' : isVoice ? '🎙 Voice' : opt.label}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Magical Click Burst & Portal Transition when clicking "Cây thông" */}
      {treeBurstOrigin && (
        <div
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          aria-hidden="true"
        >
          {/* Expanding midnight-gold portal backdrop that seamlessly bridges into minhanh.html */}
          <div
            className="animate-tree-portal absolute h-24 w-24 rounded-full"
            style={{
              left: treeBurstOrigin.x,
              top: treeBurstOrigin.y,
              background:
                'radial-gradient(circle, rgba(255,228,140,0.95) 0%, rgba(46,196,123,0.88) 18%, rgba(20,40,75,0.98) 46%, rgba(2,5,13,1) 76%)',
            }}
          />

          {/* Concentric golden & emerald shockwave rings */}
          <span
            className="animate-tree-shockwave absolute h-28 w-28 rounded-full border-[3px] border-[#ffe066]"
            style={{
              left: treeBurstOrigin.x,
              top: treeBurstOrigin.y,
              boxShadow: '0 0 24px rgba(255,224,102,0.85), inset 0 0 18px rgba(255,224,102,0.55)',
            }}
          />
          <span
            className="animate-tree-shockwave absolute h-24 w-24 rounded-full border-[2.5px] border-[#6ef0b4]"
            style={{
              left: treeBurstOrigin.x,
              top: treeBurstOrigin.y,
              animationDelay: '0.1s',
              boxShadow: '0 0 22px rgba(86,240,165,0.8)',
            }}
          />

          {/* Radiating snowflakes, stars & golden sparkles */}
          {burstParticles.map((p) => (
            <span
              key={p.id}
              className="absolute"
              style={
                {
                  left: treeBurstOrigin.x,
                  top: treeBurstOrigin.y,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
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
                  className="h-full w-full drop-shadow-[0_0_8px_rgba(255,230,130,0.9)]"
                />
              ) : p.kind === 'snow' ? (
                <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]">
                  <path
                    d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"
                    stroke={p.color}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              ) : p.kind === 'star' ? (
                <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_0_6px_rgba(255,214,102,0.9)]">
                  <polygon
                    points="12,2 14.9,8.7 22,9.3 16.6,14 18.2,21 12,17.2 5.8,21 7.4,14 2,9.3 9.1,8.7"
                    fill={p.color}
                  />
                </svg>
              ) : (
                <span
                  className="block h-full w-full rounded-full"
                  style={{
                    backgroundColor: p.color,
                    boxShadow: `0 0 10px ${p.color}`,
                  }}
                />
              )}
            </span>
          ))}
        </div>
      )}

      {/* Acoustic Rose-Violet Burst & Portal Transition when clicking "Voice" */}
      {voiceBurstOrigin && (
        <div
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          aria-hidden="true"
        >
          {/* Expanding velvet rose-violet portal bridging seamlessly into VoiceOfDatPage intro */}
          <div
            className="animate-voice-portal absolute h-24 w-24 rounded-full"
            style={{
              left: voiceBurstOrigin.x,
              top: voiceBurstOrigin.y,
              background:
                'radial-gradient(circle, rgba(255,158,194,0.96) 0%, rgba(192,132,252,0.92) 22%, rgba(77,25,77,0.98) 50%, rgba(18,6,28,1) 76%)',
            }}
          />

          {/* Concentric sound-wave shockwave rings */}
          <span
            className="animate-tree-shockwave absolute h-28 w-28 rounded-full border-[3px] border-[#ff85b3]"
            style={{
              left: voiceBurstOrigin.x,
              top: voiceBurstOrigin.y,
              boxShadow: '0 0 26px rgba(255,133,179,0.88), inset 0 0 18px rgba(255,133,179,0.55)',
            }}
          />
          <span
            className="animate-tree-shockwave absolute h-24 w-24 rounded-full border-[2.5px] border-[#c084fc]"
            style={{
              left: voiceBurstOrigin.x,
              top: voiceBurstOrigin.y,
              animationDelay: '0.1s',
              boxShadow: '0 0 24px rgba(192,132,252,0.85)',
            }}
          />
          <span
            className="animate-tree-shockwave absolute h-20 w-20 rounded-full border-[2px] border-[#7ce8ff]"
            style={{
              left: voiceBurstOrigin.x,
              top: voiceBurstOrigin.y,
              animationDelay: '0.2s',
              boxShadow: '0 0 20px rgba(124,232,255,0.8)',
            }}
          />

          {/* Radiating musical notes, hearts, sparkles & glowing dots */}
          {voiceBurstParticles.map((p) => (
            <span
              key={p.id}
              className="absolute flex items-center justify-center font-bold"
              style={
                {
                  left: voiceBurstOrigin.x,
                  top: voiceBurstOrigin.y,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  color: p.color,
                  fontSize: `${p.size}px`,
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
                  className="h-full w-full drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                />
              ) : p.kind === 'heart' ? (
                <PixelHeart filled color={p.color} className="h-full w-full" />
              ) : p.kind === 'note' ? (
                <span className="drop-shadow-[0_0_8px_rgba(255,158,194,0.95)]">{p.symbol}</span>
              ) : (
                <span
                  className="block h-full w-full rounded-full"
                  style={{
                    backgroundColor: p.color,
                    boxShadow: `0 0 10px ${p.color}`,
                  }}
                />
              )}
            </span>
          ))}
        </div>
      )}

      {/* Bottom control: Pause / Resume orbit */}
      <div className="relative z-10 mt-2 shrink-0 flex items-center gap-3 sm:mt-3">
        <button
          type="button"
          onClick={() => {
            soundBox.click();
            setIsPaused((p) => !p);
          }}
          className="retro-btn flex cursor-pointer items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 font-retro-mono text-[11px] font-bold text-[#5d2038] hover:bg-[#ffe8f1]"
        >
          <span>{isPaused ? '▶' : '⏸'}</span>
          <span>{isPaused ? 'Tiếp tục xoay' : 'Tạm dừng xoay'}</span>
        </button>
      </div>

      {/* Cute Retro Preview Modal when clicking any of the 4 options */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2e101c]/45 px-4 backdrop-blur-[2px]"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-[430px] rounded-[2px] border-[2.5px] border-[#1e0b10] bg-[#6e101f] p-[7px] pt-0 shadow-[0_20px_50px_rgba(30,8,16,0.42)]"
            style={{ animation: 'dialogPop 0.34s cubic-bezier(0.22, 1.35, 0.36, 1) both' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Title Bar */}
            <div className="flex h-8 items-center justify-between px-1.5">
              <span className="font-retro text-lg tracking-wider text-[#fce8ed]">{selected.modalTitle}</span>
              <button
                type="button"
                onClick={() => {
                  soundBox.click();
                  setSelected(null);
                }}
                aria-label="Đóng"
                className="flex h-4.5 w-4.5 cursor-pointer items-center justify-center border border-[#1e0b10] bg-[#f4efe5] font-mono text-xs leading-none font-bold text-[#1e0b10] hover:bg-[#ffd6e6]"
              >
                ×
              </button>
            </div>

            {/* Inner paper body */}
            <div className="retro-paper relative flex flex-col items-center border-2 border-[#1e0b10] px-6 py-6 text-center">
              <div
                className="mb-3 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#1e0b10] shadow-[0_4px_0_#1e0b10]"
                style={{ backgroundColor: selected.badgeColor }}
              >
                {selected.icon}
              </div>

              <h2 className="font-retro text-3xl font-bold text-[#6e101f]">{selected.label}</h2>
              <p className="text-[11px] font-bold tracking-wider text-[#b05d7b] uppercase">
                {selected.subtitle}
              </p>

              <p className="mt-3 font-retro-mono text-xs leading-relaxed font-semibold text-[#2d131b] sm:text-[13px]">
                {selected.modalDesc}
              </p>

              <button
                type="button"
                onClick={() => {
                  soundBox.click();
                  setSelected(null);
                }}
                className="retro-btn mt-5 cursor-pointer bg-[#efe7d8] px-6 py-2 font-retro-mono text-xs font-bold text-[#1e0b10] hover:bg-[#ffe0ec]"
              >
                Chọn món khác ✨
              </button>

              <div className="pointer-events-none absolute right-3 bottom-2 left-3 flex justify-between">
                <PixelDaisyCorner className="h-4 w-4" />
                <PixelDaisyCorner className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
