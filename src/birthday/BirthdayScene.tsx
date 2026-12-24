import React, { useEffect, useMemo, useState } from 'react';
import minhanhPhoto from '../img/minhanh1.jpg';
import { FourPointSparkle, PixelHeart, PixelStar } from './PixelArt';
import { soundBox } from './musicBox';

interface BirthdaySceneProps {
  onNext: () => void;
}

/* Crisp Horizontal-Striped Pixel Pine Tree (exact aesthetic of Image 2!) */
const StripedPineTree: React.FC<{
  x: number;
  baseY: number;
  width: number;
  height: number;
  palette: [string, string, string];
  trunkColor?: string;
  layers?: number;
}> = ({ x, baseY, width, height, palette, trunkColor = '#6f4a45', layers = 14 }) => {
  const trunkH = Math.max(22, height * 0.14);
  const trunkW = Math.max(10, width * 0.13);
  const treeH = height - trunkH * 0.45;
  const layerH = treeH / layers;
  const rects: React.ReactNode[] = [];

  for (let i = 0; i < layers; i++) {
    const progress = (i + 1) / layers;
    const w = Math.max(6, width * progress);
    const y = baseY - height + i * layerH;
    const color = palette[i % palette.length];
    rects.push(
      <rect
        key={i}
        x={x - w / 2}
        y={y}
        width={w}
        height={layerH + 0.8}
        fill={color}
      />
    );
    // Subtle dark pixel shadow stripe at bottom edge of alternating rows
    if (i % 2 === 1) {
      rects.push(
        <rect
          key={`s-${i}`}
          x={x - w / 2}
          y={y + layerH - Math.max(2, layerH * 0.28)}
          width={w}
          height={Math.max(2, layerH * 0.28)}
          fill="rgba(20, 10, 35, 0.14)"
        />
      );
    }
  }

  return (
    <g shapeRendering="crispEdges">
      {/* Trunk */}
      <rect x={x - trunkW / 2} y={baseY - trunkH * 0.45} width={trunkW} height={trunkH} fill={trunkColor} />
      {rects}
    </g>
  );
};

/* Fluffy Pixel Cloud (white + baby pink like Image 2) */
const PixelCloud: React.FC<{
  x: number;
  y: number;
  scale?: number;
  fill: string;
  accent?: string;
}> = ({ x, y, scale = 1, fill, accent }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} shapeRendering="crispEdges">
    <rect x="16" y="0" width="28" height="10" fill={fill} />
    <rect x="6" y="8" width="52" height="12" fill={fill} />
    <rect x="0" y="16" width="66" height="12" fill={fill} />
    <rect x="10" y="24" width="46" height="6" fill={accent ?? fill} />
  </g>
);

/* Pixel Ribbon Banner with swallowtail notches + bold pixel outlined text */
const RibbonBanner: React.FC<{
  text: string;
  ribbonFill: string;
  ribbonShadow: string;
  textColor: string;
  textStroke: string;
  baseRot: string;
  delayMs: number;
  fontSizeClass: string;
  decorLeft?: React.ReactNode;
  decorRight?: React.ReactNode;
  visible: boolean;
}> = ({
  text,
  ribbonFill,
  ribbonShadow,
  textColor,
  textStroke,
  baseRot,
  delayMs,
  fontSizeClass,
  decorLeft,
  decorRight,
  visible,
}) => (
  <div
    className="relative flex items-center justify-center"
    style={
      {
        '--base-rot': baseRot,
        opacity: visible ? 1 : 0,
        animation: visible
          ? `bannerDropIn 0.72s cubic-bezier(0.22, 1.38, 0.36, 1) ${delayMs}ms both, bannerBob 4.2s ease-in-out ${
              delayMs + 760
            }ms infinite`
          : 'none',
      } as React.CSSProperties
    }
  >
    {/* Notched pixel ribbon SVG background */}
    <div className="relative px-7 py-3 sm:px-12 sm:py-4.5">
      <svg
        viewBox="0 0 360 90"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_6px_0_rgba(30,11,16,0.28)]"
        shapeRendering="crispEdges"
      >
        {/* Outer black pixel border */}
        <path
          d="M0,4 L360,4 L344,45 L360,86 L0,86 L16,45 Z"
          fill="#1e0b10"
        />
        {/* Inner ribbon fill */}
        <path
          d="M8,10 L352,10 L337,45 L352,80 L8,80 L23,45 Z"
          fill={ribbonFill}
        />
        {/* Inner highlight top strip */}
        <path
          d="M12,14 L348,14 L346,21 L14,21 Z"
          fill="rgba(255,255,255,0.45)"
        />
        {/* Bottom soft bevel shadow */}
        <path
          d="M12,72 L348,72 L350,79 L10,79 Z"
          fill={ribbonShadow}
        />
        {/* Decorative vertical crease lines like Image 2 */}
        <rect x="28" y="14" width="3" height="62" fill="rgba(30,11,16,0.12)" />
        <rect x="329" y="14" width="3" height="62" fill="rgba(30,11,16,0.12)" />
      </svg>

      {/* Bold pixel text with thick crisp black outline & pixel drop shadow */}
      <span
        className={`relative z-10 block font-pixel-title leading-none tracking-tight select-none ${fontSizeClass}`}
        style={{
          color: textColor,
          textShadow: `
            -2.5px -2.5px 0 #1e0b10,
             2.5px -2.5px 0 #1e0b10,
            -2.5px  2.5px 0 #1e0b10,
             2.5px  2.5px 0 #1e0b10,
             0px   -2.5px 0 #1e0b10,
             0px    2.5px 0 #1e0b10,
            -2.5px  0px   0 #1e0b10,
             2.5px  0px   0 #1e0b10,
             4px    5px   0 ${textStroke}
          `,
        }}
      >
        {text}
      </span>

      {/* Optional corner stars / candle decorations anchored strictly to banner outer box */}
      {decorLeft && <div className="pointer-events-none absolute inset-0 z-20">{decorLeft}</div>}
      {decorRight && <div className="pointer-events-none absolute inset-0 z-20">{decorRight}</div>}
    </div>
  </div>
);

interface BalloonData {
  id: number;
  left: string;
  size: number;
  color: string;
  highlight: string;
  duration: string;
  delay: string;
  sway: string;
}

function seeded(n: number) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const BirthdayScene: React.FC<BirthdaySceneProps> = ({ onNext }) => {
  const [stepVisible, setStepVisible] = useState(0); // 1: Happy, 2: BirthDay, 3: Noeliuuoiiii, 4: Next button
  const [photoZoom, setPhotoZoom] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setStepVisible(1), 220);
    const t2 = window.setTimeout(() => setStepVisible(2), 920);
    const t3 = window.setTimeout(() => setStepVisible(3), 1650);
    const t4 = window.setTimeout(() => setStepVisible(4), 2600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, []);

  // Rising pastel balloons ("hiệu ứng bong bóng bay lên")
  const balloons = useMemo<BalloonData[]>(() => {
    const palettes: Array<[string, string]> = [
      ['#ff9ec2', '#ffd6e6'], // baby pink
      ['#c7a4ff', '#ebdfff'], // lavender
      ['#a2e6c9', '#dcfaee'], // mint
      ['#98d8ff', '#d6f0ff'], // sky blue
      ['#ffe58a', '#fff6cc'], // butter yellow
      ['#ffb89e', '#ffe0d4'], // peach
    ];
    return Array.from({ length: 18 }, (_, i) => {
      const [color, highlight] = palettes[i % palettes.length];
      return {
        id: i,
        left: `${Math.round(4 + seeded(i + 3) * 90)}%`,
        size: 38 + Math.round(seeded(i + 11) * 24),
        color,
        highlight,
        duration: `${(9 + seeded(i + 23) * 7).toFixed(2)}s`,
        delay: `${(seeded(i + 37) * 9).toFixed(2)}s`,
        sway: `${Math.round((seeded(i + 53) - 0.5) * 44)}px`,
      };
    });
  }, []);

  // Gentle falling sparkles / confetti dust
  const sparkles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${Math.round(seeded(i + 71) * 98)}%`,
        top: `${Math.round(seeded(i + 91) * 85)}%`,
        size: i % 3 === 0 ? 5 : 3.5,
        color: i % 4 === 0 ? '#fff5a6' : i % 4 === 1 ? '#ffd1e3' : '#ffffff',
        delay: `${(seeded(i + 113) * 3).toFixed(2)}s`,
      })),
    []
  );

  return (
    <div
      className="animate-screen-in fixed inset-0 z-20 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #8fd0f4 0%, #a9dcf6 48%, #c9eafa 82%, #d8f0fc 100%)',
      }}
    >
      {/* Full-viewport Pixel Landscape SVG matching Image 2! */}
      <svg
        viewBox="0 0 1200 680"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Distant misty pink/white pixel clouds */}
        <g className="animate-cloud-drift" style={{ '--cd': '22s' } as React.CSSProperties}>
          <PixelCloud x={14} y={10} scale={3.1} fill="#f8b7d4" accent="#f59fc6" />
          <PixelCloud x={48} y={56} scale={1.9} fill="#ffffff" accent="#eef7ff" />
        </g>

        <g className="animate-cloud-drift" style={{ '--cd': '26s', animationDelay: '-6s' } as React.CSSProperties}>
          <PixelCloud x={720} y={8} scale={3.4} fill="#f9bfd9" accent="#f2a2c6" />
          <PixelCloud x={885} y={48} scale={2.2} fill="#ffffff" accent="#eef7ff" />
          <PixelCloud x={1010} y={96} scale={2.4} fill="#f7b7d4" accent="#ee9fc4" />
        </g>

        {/* Soft distant lavender mountain peaks */}
        <g shapeRendering="crispEdges" opacity="0.58">
          <polygon points="0,570 190,340 390,570" fill="#c7b8e6" />
          <polygon points="180,570 360,390 540,570" fill="#d3c5ee" />
          <polygon points="730,570 920,350 1120,570" fill="#cabbe9" />
          <polygon points="940,570 1110,380 1260,570" fill="#d9c9f0" />
        </g>

        {/* Back layer pine trees (left green/teal & right lavender/purple) */}
        <StripedPineTree
          x={50}
          baseY={618}
          width={150}
          height={435}
          palette={['#59a96a', '#3f8f54', '#2e7544']}
          layers={16}
        />
        <StripedPineTree
          x={145}
          baseY={622}
          width={175}
          height={420}
          palette={['#67b778', '#489a5c', '#357e4b']}
          layers={15}
        />
        <StripedPineTree
          x={252}
          baseY={612}
          width={165}
          height={365}
          palette={['#4c9ca0', '#397f84', '#2a656a']}
          layers={14}
        />
        {/* Subtle dusty mauve tree peeking behind left side of banners */}
        <StripedPineTree
          x={370}
          baseY={606}
          width={170}
          height={395}
          palette={['#c8a4c9', '#b086b5', '#966c9e']}
          layers={15}
        />

        {/* Right side green pine behind bottom-right of banners */}
        <StripedPineTree
          x={822}
          baseY={628}
          width={215}
          height={360}
          palette={['#59ae6e', '#3e8d55', '#2d7243']}
          layers={14}
        />
        {/* Iconic Tall Pastel Purple/Lavender Striped Pine Trees on the right (Image 2!) */}
        <StripedPineTree
          x={1018}
          baseY={626}
          width={235}
          height={510}
          palette={['#dfb7e3', '#c592cb', '#a774b1']}
          trunkColor="#7a4c62"
          layers={18}
        />
        <StripedPineTree
          x={1162}
          baseY={628}
          width={185}
          height={410}
          palette={['#d9ace0', '#bf88c8', '#9c68a8']}
          trunkColor="#73495f"
          layers={15}
        />

        {/* Front lush grass ground */}
        <rect x="0" y="618" width="1200" height="70" fill="#a8da83" shapeRendering="crispEdges" />
        <rect x="0" y="618" width="1200" height="10" fill="#c1e89e" shapeRendering="crispEdges" />
        <rect x="0" y="646" width="1200" height="40" fill="#94cb6e" shapeRendering="crispEdges" />

        {/* Tiny pixel flowers on grass */}
        {[90, 210, 340, 490, 660, 770, 910, 1070].map((fx, i) => (
          <g key={fx} shapeRendering="crispEdges">
            <rect x={fx} y={634 + (i % 2) * 12} width="8" height="8" fill={i % 2 === 0 ? '#ffd1e3' : '#fff3a8'} />
            <rect x={fx + 2} y={636 + (i % 2) * 12} width="4" height="4" fill="#ff7aa8" />
          </g>
        ))}

        {/* Iconic Big White 4-Point Sparkle upper-right */}
        <g transform="translate(715, 76)" className="animate-twinkle-star" style={{ transformOrigin: '34px 34px' }}>
          <path d="M34 0 L41 27 L68 34 L41 41 L34 68 L27 41 L0 34 L27 27 Z" fill="#ffffff" />
        </g>

        {/* Subtle outline heart near purple tree just like Image 2 */}
        <g transform="translate(972, 540)" opacity="0.72">
          <path
            d="M8 14 C2 9, 0 5, 3 2 C5 0, 8 2, 8 4 C8 2, 11 0, 13 2 C16 5, 14 9, 8 14 Z"
            fill="none"
            stroke="#d93870"
            strokeWidth="2"
          />
        </g>
      </svg>

      {/* Twinkling background pixel snow/confetti dots */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {sparkles.map((s) => (
          <span
            key={s.id}
            className="animate-twinkle-star absolute rounded-[1px]"
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: s.color,
              animationDelay: s.delay,
              boxShadow: '0 0 6px rgba(255,255,255,0.8)',
            }}
          />
        ))}
      </div>

      {/* Continuous Floating Pastel Balloons ("bong bóng bay lên") */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {balloons.map((b) => (
          <div
            key={b.id}
            className="absolute bottom-0"
            style={
              {
                left: b.left,
                '--sway': b.sway,
                animation: `balloonRise ${b.duration} linear ${b.delay} infinite`,
              } as React.CSSProperties
            }
          >
            <svg
              width={b.size}
              height={b.size * 1.9}
              viewBox="0 0 40 76"
              aria-hidden="true"
              className="drop-shadow-sm"
            >
              {/* Wavy pixel-style string */}
              <path
                d="M20 42 Q25 50 18 58 T20 75"
                fill="none"
                stroke="#3a2434"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.72"
              />
              {/* Balloon knot */}
              <polygon points="17,40 23,40 20,44" fill={b.color} stroke="#1e0b10" strokeWidth="1.6" />
              {/* Balloon body */}
              <ellipse cx="20" cy="22" rx="15" ry="18" fill={b.color} stroke="#1e0b10" strokeWidth="2.1" />
              {/* Cute glossy highlight */}
              <ellipse cx="14" cy="14" rx="3.4" ry="5.5" fill={b.highlight} transform="rotate(20 14 14)" />
              <circle cx="11.5" cy="21" r="1.4" fill="#ffffff" opacity="0.85" />
            </svg>
          </div>
        ))}
      </div>

      {/* Center Stage: 3 Tilted Stacked Pixel Banners ("Happy", "BirthDay", "Noeliuuoiiii") */}
      <div className="relative z-20 flex w-full max-w-[780px] flex-col items-center justify-center gap-4.5 px-3 sm:gap-6">
        {/* Banner 1: Happy */}
        <div className="-translate-x-4 sm:-translate-x-10">
          <RibbonBanner
            text="Happy"
            ribbonFill="#fef1a0"
            ribbonShadow="#f0da72"
            textColor="#ff2e88"
            textStroke="#a30b4d"
            baseRot="-4deg"
            delayMs={0}
            visible={stepVisible >= 1}
            fontSizeClass="text-[28px] sm:text-[46px] md:text-[52px]"
            decorLeft={
              <PixelStar
                color="#38b6ff"
                size={26}
                className="animate-twinkle-star absolute -top-4 -left-4"
              />
            }
            decorRight={
              <PixelStar
                color="#ff4d6d"
                size={24}
                className="animate-twinkle-star absolute -right-3 -bottom-3"
                style={{ animationDelay: '0.5s' }}
              />
            }
          />
        </div>

        {/* Banner 2: BirthDay */}
        <div className="translate-x-4 sm:translate-x-10">
          <RibbonBanner
            text="BirthDay"
            ribbonFill="#cbb4f8"
            ribbonShadow="#b295ee"
            textColor="#ffd93d"
            textStroke="#9c5a00"
            baseRot="3.5deg"
            delayMs={0}
            visible={stepVisible >= 2}
            fontSizeClass="text-[24px] sm:text-[38px] md:text-[44px]"
            decorLeft={
              <PixelStar
                color="#ff9f1c"
                size={24}
                className="animate-twinkle-star absolute -bottom-3 -left-3"
                style={{ animationDelay: '0.9s' }}
              />
            }
            decorRight={
              <>
                <PixelStar
                  color="#4caf50"
                  size={26}
                  className="animate-twinkle-star absolute -top-4 -right-3"
                  style={{ animationDelay: '0.3s' }}
                />
                {/* Cute lit candle hanging outside bottom-right beside BirthDay just like Image 2! */}
                <svg
                  viewBox="0 0 18 46"
                  className="pixelated absolute -right-7 -bottom-6 h-13 w-5.5 drop-shadow-sm sm:-right-8"
                  shapeRendering="crispEdges"
                >
                  <g className="animate-flame" style={{ transformOrigin: '9px 11px' }}>
                    <rect x="8" y="1" width="2" height="4" fill="#fff7b2" />
                    <rect x="6" y="5" width="6" height="5" fill="#ffb703" />
                    <rect x="7" y="9" width="4" height="2" fill="#fb8500" />
                  </g>
                  <rect x="5" y="12" width="8" height="32" fill="#1e0b10" />
                  <rect x="6" y="13" width="6" height="30" fill="#fff1d6" />
                  <rect x="6" y="18" width="6" height="4" fill="#ff7096" />
                  <rect x="6" y="27" width="6" height="4" fill="#ff7096" />
                  <rect x="6" y="36" width="6" height="4" fill="#ff7096" />
                </svg>
              </>
            }
          />
        </div>

        {/* Banner 3: Noeliuuoiiii */}
        <div className="-translate-x-2 sm:-translate-x-6">
          <RibbonBanner
            text="Noeliuuoiiii"
            ribbonFill="#ffb8d4"
            ribbonShadow="#f295ba"
            textColor="#2eb5ff"
            textStroke="#0f4c81"
            baseRot="-2.8deg"
            delayMs={0}
            visible={stepVisible >= 3}
            fontSizeClass="text-[19px] sm:text-[31px] md:text-[36px]"
            decorLeft={
              <PixelStar
                color="#ffe066"
                size={25}
                className="animate-twinkle-star absolute -bottom-3 -left-3"
                style={{ animationDelay: '1.1s' }}
              />
            }
            decorRight={
              <div
                className="animate-twinkle-star absolute -right-7 -bottom-3 h-9 w-9"
                style={{ animationDelay: '0.7s' }}
              >
                <FourPointSparkle className="h-full w-full" color="#fff8d6" />
              </div>
            }
          />
        </div>

        {/* Next CTA button gracefully appearing after all 3 banners */}
        <div
          className="mt-6 transition-all duration-700 sm:mt-8"
          style={{
            opacity: stepVisible >= 4 ? 1 : 0,
            transform: stepVisible >= 4 ? 'translateY(0)' : 'translateY(16px)',
            pointerEvents: stepVisible >= 4 ? 'auto' : 'none',
          }}
        >
          <button
            type="button"
            onClick={() => {
              soundBox.click();
              onNext();
            }}
            className="retro-btn animate-pulse-soft flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#ff70a6] via-[#ff4d88] to-[#c77dff] px-7 py-3 font-retro-mono text-xs font-bold tracking-wider text-white uppercase sm:text-sm"
          >
            <PixelHeart filled color="#fff5f8" className="h-4 w-4" />
            <span>Mở QUÀ CỦA ĐẠT</span>
            <span aria-hidden="true">🎁 →</span>
          </button>
        </div>

        {/* Mobile inline Polaroid card of Minh Anh so it never overlaps banners */}
        <div
          className="mt-4 transition-all duration-700 sm:hidden"
          style={{
            opacity: stepVisible >= 3 ? 1 : 0,
            transform: stepVisible >= 3 ? 'translateY(0) scale(1)' : 'translateY(18px) scale(0.92)',
            pointerEvents: stepVisible >= 3 ? 'auto' : 'none',
          }}
        >
          <button
            type="button"
            onClick={() => {
              soundBox.click();
              setPhotoZoom(true);
            }}
            aria-label="Phóng to ảnh của Minh Anh"
            className="group relative block w-[210px] -rotate-2 cursor-pointer rounded-[6px] border-[2.5px] border-[#1e0b10] bg-[#fffdf9] p-2 pb-2.5 shadow-[5px_6px_0_rgba(30,11,16,0.28)] transition-transform duration-300 active:scale-95"
          >
            {/* Cute pastel washi tape */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 rotate-2 border border-[#1e0b10]/30 bg-[#ffd1e6]/90 shadow-sm"
            />
            <div className="relative aspect-[5/3] w-full overflow-hidden rounded-[3px] border-2 border-[#1e0b10] bg-white">
              <img
                src={minhanhPhoto}
                alt="Noel yeu oiii - Minh Anh"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between px-0.5">
              <span className="font-retro text-base leading-none font-bold text-[#6e101f]">
                Noel yeu oiii ❄️
              </span>
              <PixelHeart filled color="#ff4d88" className="h-3.5 w-3.5" />
            </div>
          </button>
        </div>
      </div>

      {/* Desktop / Tablet Corner Framed Polaroid of Minh Anh */}
      <div
        className="fixed right-5 bottom-6 z-30 hidden transition-all duration-700 sm:block lg:right-8 lg:bottom-8"
        style={{
          opacity: stepVisible >= 3 ? 1 : 0,
          transform:
            stepVisible >= 3
              ? 'translateY(0) scale(1) rotate(3deg)'
              : 'translateY(28px) scale(0.88) rotate(7deg)',
          pointerEvents: stepVisible >= 3 ? 'auto' : 'none',
        }}
      >
        <button
          type="button"
          onClick={() => {
            soundBox.click();
            setPhotoZoom(true);
          }}
          aria-label="Phóng to ảnh của Minh Anh"
          title="Bấm để xem ảnh lớn nha ✨"
          className="group relative block w-[215px] cursor-pointer rounded-[8px] border-[3px] border-[#1e0b10] bg-[#fffdf9] p-2.5 pb-3 text-left shadow-[7px_8px_0_rgba(30,11,16,0.28)] transition-all duration-300 hover:-translate-y-2 hover:rotate-[-2deg] hover:shadow-[10px_12px_0_rgba(30,11,16,0.32)] lg:w-[262px] xl:w-[288px]"
        >
          {/* Decorative pastel striped washi tape pinned on top */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-3.5 left-1/2 z-20 h-5 w-20 -translate-x-1/2 -rotate-3 border border-[#1e0b10]/25 shadow-sm"
            style={{
              backgroundImage:
                'repeating-linear-gradient(-45deg, rgba(255,184,212,0.92), rgba(255,184,212,0.92) 6px, rgba(255,232,243,0.95) 6px, rgba(255,232,243,0.95) 12px)',
            }}
          />

          {/* Cute corner sticker accents */}
          <PixelStar
            color="#ffe066"
            size={22}
            className="animate-twinkle-star pointer-events-none absolute -top-3 -left-3 z-20 drop-shadow-sm"
          />
          <div className="pointer-events-none absolute -right-3 -bottom-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1e0b10] bg-[#ffe0ec] shadow-[0_2px_0_#1e0b10]">
            <PixelHeart filled color="#ff4d88" className="animate-heart-bob h-4 w-4" />
          </div>

          {/* Inner framed photo (cropped cleanly to profile header!) */}
          <div className="relative aspect-[5/3] w-full overflow-hidden rounded-[4px] border-2 border-[#1e0b10] bg-white shadow-[inset_0_0_0_2px_rgba(255,184,212,0.35)]">
            <img
              src={minhanhPhoto}
              alt="Noel yeu oiii - Minh Anh"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
            />
            {/* Tiny pastel glossy sheen overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/25"
            />
          </div>

          {/* Polaroid caption */}
          <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
            <div className="min-w-0">
              <p className="truncate font-retro text-xl leading-none font-bold text-[#6e101f]">
                Noel yeu oiii ❄️
              </p>
              <p className="mt-0.5 font-retro-mono text-[9.5px] font-bold tracking-wider text-[#b05d7b] uppercase">
                25/12 • Minh Anh ✨
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-[#1e0b10] bg-[#fff0f6] px-2 py-0.5 font-retro-mono text-[9px] font-bold text-[#8c2d52] transition-colors group-hover:bg-[#ff70a6] group-hover:text-white">
              Xem 🔍
            </span>
          </div>
        </button>
      </div>

      {/* Cute Retro Lightbox when clicking the Polaroid */}
      {photoZoom && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2e101c]/55 p-4 backdrop-blur-[3px]"
          onClick={() => setPhotoZoom(false)}
        >
          <div
            className="relative w-full max-w-[420px] rounded-[2px] border-[2.5px] border-[#1e0b10] bg-[#6e101f] p-[7px] pt-0 shadow-[0_24px_60px_rgba(30,8,16,0.48)]"
            style={{ animation: 'dialogPop 0.32s cubic-bezier(0.22, 1.35, 0.36, 1) both' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-8 items-center justify-between px-1.5">
              <span className="font-retro text-lg tracking-wider text-[#fce8ed]">
                minhanh_2512.jpg
              </span>
              <button
                type="button"
                onClick={() => {
                  soundBox.click();
                  setPhotoZoom(false);
                }}
                aria-label="Đóng ảnh"
                className="flex h-5 w-5 cursor-pointer items-center justify-center border border-[#1e0b10] bg-[#f4efe5] font-mono text-xs leading-none font-bold text-[#1e0b10] hover:bg-[#ffd6e6]"
              >
                ×
              </button>
            </div>

            <div className="retro-paper border-2 border-[#1e0b10] p-3">
              <div className="overflow-hidden rounded-[3px] border-2 border-[#1e0b10] bg-white">
                <img
                  src={minhanhPhoto}
                  alt="Ảnh đầy đủ của Minh Anh"
                  className="max-h-[68vh] w-full object-contain"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between px-1">
                <span className="font-retro text-xl font-bold text-[#6e101f]">
                  Noel yeu oiii ❄️
                </span>
                <span className="font-retro-mono text-[10px] font-bold text-[#9a5c76]">
                  25/12/2026 💕
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
