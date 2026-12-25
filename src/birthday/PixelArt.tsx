import React from 'react';

/* 1. Pixel 3-Tier Birthday Cake (matching Image 1!) */
export const PixelCake: React.FC<{ className?: string }> = ({ className = 'w-28 h-32' }) => (
  <svg viewBox="0 0 36 42" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-label="Birthday cake">
    {/* Candle flame */}
    <g className="animate-flame" style={{ transformOrigin: '18px 8px' }}>
      <rect x="17" y="1" width="2" height="2" fill="#fff7b2" />
      <rect x="16" y="3" width="4" height="3" fill="#ffbe2e" />
      <rect x="17" y="3" width="2" height="2" fill="#fff7b2" />
      <rect x="17" y="6" width="2" height="1" fill="#ff6a1a" />
    </g>
    {/* Candle body */}
    <rect x="16" y="7" width="4" height="7" fill="#1e0b10" />
    <rect x="17" y="8" width="2" height="5" fill="#fff2d6" />
    <rect x="17" y="9" width="2" height="1" fill="#f5b342" />
    <rect x="17" y="11" width="2" height="1" fill="#f5b342" />

    {/* Cherry */}
    <rect x="14" y="13" width="8" height="4" fill="#1e0b10" />
    <rect x="15" y="12" width="6" height="6" fill="#1e0b10" />
    <rect x="15" y="13" width="3" height="3" fill="#c9182b" />
    <rect x="18" y="13" width="3" height="3" fill="#a41323" />
    <rect x="15" y="13" width="1" height="1" fill="#ff8fa3" />
    <rect x="16" y="16" width="4" height="1" fill="#800f1b" />

    {/* Top tier outline */}
    <rect x="11" y="16" width="14" height="8" fill="#1e0b10" />
    {/* Top tier frosting */}
    <rect x="12" y="17" width="12" height="4" fill="#fff9ef" />
    <rect x="12" y="21" width="12" height="1" fill="#5e3219" />
    <rect x="12" y="22" width="12" height="1" fill="#efe2cd" />
    {/* Top tier sprinkles */}
    <rect x="14" y="18" width="1" height="1" fill="#ff6b9d" />
    <rect x="19" y="19" width="1" height="1" fill="#6bc5ff" />
    <rect x="21" y="18" width="1" height="1" fill="#ffc93c" />

    {/* Middle tier outline */}
    <rect x="8" y="23" width="20" height="7" fill="#1e0b10" />
    {/* Middle tier frosting */}
    <rect x="9" y="24" width="18" height="3" fill="#fffaf2" />
    <rect x="9" y="26" width="18" height="1" fill="#6a381d" />
    <rect x="9" y="27" width="18" height="2" fill="#f3e7d3" />
    <rect x="9" y="28" width="18" height="1" fill="#c89f72" />
    {/* Sprinkles */}
    <rect x="11" y="25" width="1" height="1" fill="#ff7096" />
    <rect x="15" y="24" width="1" height="1" fill="#ffd166" />
    <rect x="20" y="25" width="1" height="1" fill="#70d6ff" />
    <rect x="24" y="25" width="1" height="1" fill="#ff9770" />

    {/* Bottom tier outline */}
    <rect x="5" y="29" width="26" height="8" fill="#1e0b10" />
    <rect x="6" y="30" width="24" height="3" fill="#fffbf4" />
    <rect x="6" y="32" width="24" height="1" fill="#5e3219" />
    <rect x="6" y="33" width="24" height="2" fill="#f1e4cf" />
    <rect x="6" y="35" width="24" height="1" fill="#5e3219" />
    {/* Drip frosting highlight */}
    <rect x="8" y="31" width="2" height="1" fill="#ffe0ea" />
    <rect x="14" y="31" width="2" height="1" fill="#e0f4ff" />
    <rect x="22" y="31" width="2" height="1" fill="#fff0b8" />
    <rect x="10" y="34" width="1" height="1" fill="#ff7096" />
    <rect x="17" y="34" width="1" height="1" fill="#70d6ff" />
    <rect x="25" y="34" width="1" height="1" fill="#ffc93c" />

    {/* Silver plate */}
    <rect x="3" y="36" width="30" height="2" fill="#1e0b10" />
    <rect x="4" y="38" width="28" height="2" fill="#1e0b10" />
    <rect x="4" y="37" width="28" height="1" fill="#e9ecef" />
    <rect x="5" y="38" width="26" height="1" fill="#adb5bd" />
    <rect x="8" y="37" width="10" height="1" fill="#ffffff" />
  </svg>
);

/* 2. Pixel Wrapped Gift Box */
export const PixelGiftBox: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 32 32" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-label="Gift box">
    {/* Bow */}
    <rect x="9" y="3" width="6" height="5" fill="#1e0b10" />
    <rect x="17" y="3" width="6" height="5" fill="#1e0b10" />
    <rect x="10" y="4" width="4" height="3" fill="#ff4d88" />
    <rect x="18" y="4" width="4" height="3" fill="#ff4d88" />
    <rect x="11" y="4" width="2" height="1" fill="#ff9ec2" />
    <rect x="19" y="4" width="2" height="1" fill="#ff9ec2" />
    <rect x="14" y="5" width="4" height="4" fill="#1e0b10" />
    <rect x="15" y="6" width="2" height="2" fill="#d91e5b" />
    {/* Lid */}
    <rect x="4" y="9" width="24" height="6" fill="#1e0b10" />
    <rect x="5" y="10" width="22" height="4" fill="#ffe1ea" />
    <rect x="5" y="10" width="22" height="1" fill="#fff5f8" />
    <rect x="14" y="10" width="4" height="4" fill="#ff4d88" />
    {/* Box body */}
    <rect x="6" y="15" width="20" height="14" fill="#1e0b10" />
    <rect x="7" y="16" width="18" height="12" fill="#ffc4d6" />
    <rect x="7" y="16" width="18" height="2" fill="#f7a8c2" />
    {/* Vertical ribbon */}
    <rect x="14" y="15" width="4" height="13" fill="#ff4d88" />
    <rect x="15" y="16" width="1" height="12" fill="#ff85ae" />
    {/* Horizontal ribbon */}
    <rect x="7" y="21" width="18" height="3" fill="#ff4d88" />
    <rect x="15" y="21" width="2" height="3" fill="#d91e5b" />
    {/* Cute sparkle */}
    <rect x="2" y="12" width="1" height="3" fill="#ffc93c" />
    <rect x="1" y="13" width="3" height="1" fill="#ffc93c" />
    <rect x="29" y="7" width="1" height="3" fill="#70d6ff" />
    <rect x="28" y="8" width="3" height="1" fill="#70d6ff" />
    {/* Shadow */}
    <rect x="5" y="29" width="22" height="2" fill="#cbbeb6" />
  </svg>
);

/* 3. Pixel Bouquet */
export const PixelBouquet: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 32 32" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-label="Flower bouquet">
    {/* Leaves back */}
    <rect x="7" y="10" width="4" height="4" fill="#4f9d69" />
    <rect x="21" y="10" width="4" height="4" fill="#4f9d69" />
    <rect x="14" y="5" width="4" height="5" fill="#5fb47a" />
    {/* Flowers */}
    {/* Center pink rose */}
    <rect x="12" y="7" width="8" height="7" fill="#1e0b10" />
    <rect x="13" y="8" width="6" height="5" fill="#ff5d8f" />
    <rect x="15" y="9" width="2" height="2" fill="#ffe5ec" />
    {/* Left daisy */}
    <rect x="7" y="11" width="6" height="6" fill="#1e0b10" />
    <rect x="8" y="12" width="4" height="4" fill="#ffffff" />
    <rect x="9" y="13" width="2" height="2" fill="#ffd166" />
    {/* Right lavender bloom */}
    <rect x="19" y="11" width="6" height="6" fill="#1e0b10" />
    <rect x="20" y="12" width="4" height="4" fill="#c792ea" />
    <rect x="21" y="13" width="2" height="2" fill="#fff2a6" />
    {/* Wrapping paper */}
    <rect x="9" y="16" width="14" height="10" fill="#1e0b10" />
    <rect x="10" y="16" width="12" height="3" fill="#fff2dd" />
    <rect x="11" y="19" width="10" height="3" fill="#f7dec0" />
    <rect x="12" y="22" width="8" height="4" fill="#ecc79d" />
    <rect x="13" y="26" width="6" height="4" fill="#1e0b10" />
    <rect x="14" y="26" width="4" height="3" fill="#f7dec0" />
    {/* Ribbon bow */}
    <rect x="11" y="20" width="10" height="2" fill="#e63973" />
    <rect x="14" y="19" width="4" height="4" fill="#ff5d8f" />
    <rect x="12" y="22" width="2" height="3" fill="#ff5d8f" />
    <rect x="18" y="22" width="2" height="3" fill="#ff5d8f" />
  </svg>
);

/* 4. Pixel Heart Tea Cup */
export const PixelHeartCup: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 32 32" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-label="Heart cup">
    {/* Floating heart steam */}
    <g className="animate-heart-bob">
      <rect x="11" y="3" width="2" height="2" fill="#ff4d88" />
      <rect x="14" y="3" width="2" height="2" fill="#ff4d88" />
      <rect x="11" y="5" width="5" height="2" fill="#ff4d88" />
      <rect x="12" y="7" width="3" height="1" fill="#ff4d88" />
      <rect x="13" y="8" width="1" height="1" fill="#ff4d88" />
    </g>
    <rect x="20" y="6" width="1" height="2" fill="#ff9ebb" />
    <rect x="21" y="4" width="1" height="2" fill="#ff9ebb" />
    {/* Handle */}
    <rect x="23" y="15" width="5" height="7" fill="#1e0b10" />
    <rect x="23" y="16" width="4" height="5" fill="#fff0f5" />
    <rect x="23" y="17" width="2" height="3" fill="#f8f5ef" />
    {/* Cup body */}
    <rect x="6" y="12" width="18" height="14" fill="#1e0b10" />
    <rect x="7" y="13" width="16" height="12" fill="#fff0f5" />
    <rect x="7" y="13" width="16" height="2" fill="#c98863" />
    <rect x="7" y="15" width="16" height="1" fill="#ffffff" />
    {/* Mini heart on cup */}
    <rect x="12" y="18" width="2" height="2" fill="#ff4d88" />
    <rect x="16" y="18" width="2" height="2" fill="#ff4d88" />
    <rect x="12" y="20" width="6" height="1" fill="#ff4d88" />
    <rect x="13" y="21" width="4" height="1" fill="#ff4d88" />
    <rect x="14" y="22" width="2" height="1" fill="#ff4d88" />
    {/* Saucer */}
    <rect x="4" y="26" width="22" height="3" fill="#1e0b10" />
    <rect x="5" y="27" width="20" height="1" fill="#f5cbd9" />
  </svg>
);

/* 5. Pixel Mini Christmas Tree (for 25/12 birthday!) */
export const PixelMiniTree: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 32 32" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-label="Christmas tree">
    {/* Star topper */}
    <g className="animate-twinkle-star">
      <rect x="15" y="1" width="2" height="5" fill="#ffd166" />
      <rect x="13" y="3" width="6" height="1" fill="#ffd166" />
      <rect x="15" y="3" width="2" height="1" fill="#fff7b2" />
    </g>
    {/* Tier 1 */}
    <rect x="13" y="6" width="6" height="2" fill="#1e0b10" />
    <rect x="11" y="8" width="10" height="3" fill="#1e0b10" />
    <rect x="14" y="7" width="4" height="1" fill="#46a758" />
    <rect x="12" y="8" width="8" height="2" fill="#3a914b" />
    {/* Tier 2 */}
    <rect x="9" y="11" width="14" height="3" fill="#1e0b10" />
    <rect x="7" y="14" width="18" height="3" fill="#1e0b10" />
    <rect x="10" y="11" width="12" height="3" fill="#46a758" />
    <rect x="8" y="14" width="16" height="2" fill="#2f7e40" />
    {/* Tier 3 */}
    <rect x="6" y="17" width="20" height="3" fill="#1e0b10" />
    <rect x="4" y="20" width="24" height="4" fill="#1e0b10" />
    <rect x="7" y="17" width="18" height="3" fill="#3a914b" />
    <rect x="5" y="20" width="22" height="3" fill="#276e37" />
    {/* Cute ornaments */}
    <rect x="15" y="9" width="2" height="2" fill="#ff4d88" />
    <rect x="11" y="13" width="2" height="2" fill="#ffd166" />
    <rect x="19" y="14" width="2" height="2" fill="#70d6ff" />
    <rect x="14" y="17" width="2" height="2" fill="#ff9ebb" />
    <rect x="8" y="20" width="2" height="2" fill="#ffd166" />
    <rect x="21" y="20" width="2" height="2" fill="#ff4d88" />
    <rect x="15" y="21" width="2" height="2" fill="#b388ff" />
    {/* Trunk */}
    <rect x="13" y="24" width="6" height="6" fill="#1e0b10" />
    <rect x="14" y="24" width="4" height="5" fill="#8b5a2b" />
    {/* Tiny gifts */}
    <rect x="6" y="26" width="5" height="4" fill="#ff5d8f" />
    <rect x="8" y="26" width="1" height="4" fill="#fff2a6" />
    <rect x="21" y="26" width="5" height="4" fill="#70d6ff" />
    <rect x="23" y="26" width="1" height="4" fill="#ff4d88" />
  </svg>
);

/* Top decorative streamers & party hat (matching Image 1's window top!) */
export const PixelStreamerTop: React.FC<{ className?: string }> = ({ className = 'w-full h-11' }) => (
  <svg viewBox="0 0 260 36" className={`pixelated ${className}`} preserveAspectRatio="xMidYMid meet" shapeRendering="crispEdges">
    {/* Mint curly streamer left */}
    <path d="M55 6 h4 v4 h4 v4 h-4 v4 h4 v6 h-4 v-4 h-4 v-4 h4 v-6 h-4 z" fill="#98e2c6" stroke="#1e0b10" strokeWidth="1" />
    {/* Pink curly streamer */}
    <path d="M90 5 h4 v5 h-4 v5 h4 v6 h-4 v4 h-3 v-5 h3 v-5 h-3 v-6 h3 z" fill="#ffb3c6" stroke="#1e0b10" strokeWidth="1" />
    {/* Sparkle + dots */}
    <rect x="120" y="6" width="2" height="8" fill="#1e0b10" />
    <rect x="117" y="9" width="8" height="2" fill="#1e0b10" />
    <rect x="120" y="7" width="2" height="6" fill="#ffd166" />
    <rect x="118" y="9" width="6" height="2" fill="#ffd166" />
    <rect x="134" y="13" width="5" height="5" fill="#d0bfff" stroke="#1e0b10" strokeWidth="1" />
    <rect x="148" y="6" width="2" height="8" fill="#1e0b10" />
    <rect x="145" y="9" width="8" height="2" fill="#1e0b10" />
    <rect x="148" y="7" width="2" height="6" fill="#ff9ebb" />
    <rect x="146" y="9" width="6" height="2" fill="#ff9ebb" />
    {/* Purple ribbon arch */}
    <path d="M168 18 c4 -10 10 -10 14 -2 c4 -8 10 -8 14 2" fill="none" stroke="#1e0b10" strokeWidth="4" />
    <path d="M168 18 c4 -10 10 -10 14 -2 c4 -8 10 -8 14 2" fill="none" stroke="#b89aff" strokeWidth="2.2" />
    {/* Party hat right */}
    <polygon points="212,28 232,6 244,24" fill="#a2e3f6" stroke="#1e0b10" strokeWidth="1.6" />
    <line x1="220" y1="19" x2="236" y2="15" stroke="#ff6b9d" strokeWidth="2" />
    <line x1="216" y1="24" x2="240" y2="19" stroke="#ffd166" strokeWidth="2" />
    <circle cx="233" cy="5" r="2.5" fill="#ff5d8f" stroke="#1e0b10" strokeWidth="1" />
    {/* Scattered tiny confetti */}
    <rect x="73" y="20" width="4" height="4" fill="#ffe066" stroke="#1e0b10" strokeWidth="0.9" />
    <rect x="199" y="10" width="4" height="4" fill="#a2e3f6" stroke="#1e0b10" strokeWidth="0.9" />
    <rect x="34" y="14" width="4" height="4" fill="#ff9ebb" stroke="#1e0b10" strokeWidth="0.9" />
    <rect x="16" y="22" width="3" height="3" fill="#c3fae8" stroke="#1e0b10" strokeWidth="0.8" />
  </svg>
);

/* Tiny Daisy icon for dialog corners */
export const PixelDaisyCorner: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 12 12" className={`pixelated ${className}`} shapeRendering="crispEdges">
    <rect x="4" y="1" width="4" height="10" fill="#1e0b10" />
    <rect x="1" y="4" width="10" height="4" fill="#1e0b10" />
    <rect x="2" y="2" width="8" height="8" fill="#1e0b10" />
    <rect x="5" y="2" width="2" height="8" fill="#fff" />
    <rect x="2" y="5" width="8" height="2" fill="#fff" />
    <rect x="3" y="3" width="6" height="6" fill="#fff" />
    <rect x="5" y="5" width="2" height="2" fill="#ffd166" />
  </svg>
);

/* Outline heart icon (matching Image 1's tiny heart above No) */
export const PixelHeart: React.FC<{ filled?: boolean; color?: string; className?: string }> = ({
  filled = false,
  color = '#a4132f',
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 14 13" className={`pixelated ${className}`} shapeRendering="crispEdges">
    {filled ? (
      <path d="M2 2 h3 v1 h1 v1 h2 v-1 h1 v-1 h3 v1 h1 v4 h-1 v1 h-1 v1 h-1 v1 h-1 v1 h-1 v1 h-2 v-1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 v-4 h1 z" fill={color} />
    ) : (
      <path d="M2 1 h3 v1 h1 v1 h2 v-1 h1 v-1 h3 v1 h1 v1 h1 v4 h-1 v1 h-1 v1 h-1 v1 h-1 v1 h-1 v1 h-2 v-1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 v-4 h1 v-1 z M3 2 v1 h-1 v3 h1 v1 h1 v1 h1 v1 h1 v1 h2 v-1 h1 v-1 h1 v-1 h1 v-1 h1 v-3 h-1 v-1 h-2 v1 h-1 v1 h-2 v-1 h-1 v-1 z" fill={color} />
    )}
  </svg>
);

/* Flower sprite variants for envelope decor & full-screen flower explosion */
export type FlowerVariant = 'sakura' | 'daisy' | 'rose' | 'buttercup' | 'lavender' | 'bluebell';

const FLOWER_COLORS: Record<FlowerVariant, { petal: string; petalAlt: string; center: string }> = {
  sakura: { petal: '#ff9ec2', petalAlt: '#ffc7de', center: '#ffd166' },
  daisy: { petal: '#ffffff', petalAlt: '#fff5f8', center: '#ffb703' },
  rose: { petal: '#ff4d7d', petalAlt: '#ff85a6', center: '#a4133c' },
  buttercup: { petal: '#ffe066', petalAlt: '#fff3a8', center: '#ff922b' },
  lavender: { petal: '#c7a4ff', petalAlt: '#e4d4ff', center: '#ffe066' },
  bluebell: { petal: '#9ad4ff', petalAlt: '#cdeaff', center: '#fff08a' },
};

export const FlowerSprite: React.FC<{
  variant: FlowerVariant;
  className?: string;
  style?: React.CSSProperties;
}> = ({ variant, className = 'w-10 h-10', style }) => {
  const c = FLOWER_COLORS[variant];
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true">
      {/* 5 rounded petals arranged harmoniously */}
      <g>
        <ellipse cx="20" cy="9.5" rx="7.2" ry="8.5" fill={c.petal} stroke="rgba(90,30,50,0.22)" strokeWidth="1" />
        <ellipse cx="30" cy="16.8" rx="7.2" ry="8.5" fill={c.petalAlt} stroke="rgba(90,30,50,0.22)" strokeWidth="1" transform="rotate(72 30 16.8)" />
        <ellipse cx="26.2" cy="28.6" rx="7.2" ry="8.5" fill={c.petal} stroke="rgba(90,30,50,0.22)" strokeWidth="1" transform="rotate(144 26.2 28.6)" />
        <ellipse cx="13.8" cy="28.6" rx="7.2" ry="8.5" fill={c.petalAlt} stroke="rgba(90,30,50,0.22)" strokeWidth="1" transform="rotate(216 13.8 28.6)" />
        <ellipse cx="10" cy="16.8" rx="7.2" ry="8.5" fill={c.petal} stroke="rgba(90,30,50,0.22)" strokeWidth="1" transform="rotate(288 10 16.8)" />
      </g>
      <circle cx="20" cy="20" r="6.2" fill={c.center} stroke="rgba(120,65,10,0.25)" strokeWidth="1" />
      <circle cx="18.2" cy="18.2" r="2" fill="rgba(255,255,255,0.65)" />
    </svg>
  );
};

/* Cute small leafy sprig */
export const LeafSprig: React.FC<{ className?: string; flip?: boolean }> = ({ className = 'w-10 h-10', flip }) => (
  <svg
    viewBox="0 0 36 36"
    className={className}
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    <path d="M6 30 C12 20, 20 12, 30 6" stroke="#5aa16f" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M12 24 C4 22, 5 14, 15 16 Z" fill="#81c794" stroke="#3f7d52" strokeWidth="1" />
    <path d="M18 18 C16 8, 25 7, 24 16 Z" fill="#6ab97f" stroke="#3f7d52" strokeWidth="1" />
    <path d="M22 14 C30 12, 31 20, 22 20 Z" fill="#92d4a3" stroke="#3f7d52" strokeWidth="1" />
  </svg>
);

/* --- Stage 4 Icons: Đĩa nhạc, Máy ảnh, Lá thư, Hộp bí ẩn --- */

export const PixelVinyl: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-label="Đĩa nhạc">
    {/* Spinning disc */}
    <g className="animate-disc-spin" style={{ transformOrigin: '20px 21px' }}>
      <circle cx="20" cy="21" r="15.5" fill="#23192d" stroke="#120919" strokeWidth="2.2" />
      {/* Grooves */}
      <circle cx="20" cy="21" r="12.5" fill="none" stroke="#47355a" strokeWidth="1.2" />
      <circle cx="20" cy="21" r="9.8" fill="none" stroke="#3a2a4d" strokeWidth="1.2" />
      {/* Glossy sheen arcs */}
      <path d="M10 15 A12 12 0 0 1 17 10" stroke="rgba(255,255,255,0.35)" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M24 31 A12 12 0 0 0 30 25" stroke="rgba(255,180,220,0.28)" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Pastel pink center label */}
      <circle cx="20" cy="21" r="6.4" fill="#ff8ab5" stroke="#120919" strokeWidth="1.8" />
      <circle cx="20" cy="21" r="2.1" fill="#fff8f0" stroke="#120919" strokeWidth="1.4" />
    </g>
    {/* Cute floating music note */}
    <g className="animate-heart-bob">
      <path d="M31 4 v8 M31 4 l6 -1.5 v7" stroke="#ff3d81" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="29.3" cy="12" r="2.3" fill="#ff3d81" />
      <circle cx="35.3" cy="9.8" r="2.3" fill="#ff3d81" />
    </g>
  </svg>
);

export const PixelCamera: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-label="Máy ảnh">
    {/* Top shutter & prism */}
    <rect x="7" y="10" width="6" height="4" rx="1.2" fill="#ff7aa8" stroke="#1e0b10" strokeWidth="1.8" />
    <rect x="14" y="8" width="12" height="5" rx="2" fill="#fff5f8" stroke="#1e0b10" strokeWidth="1.8" />
    {/* Camera body */}
    <rect x="4" y="12" width="32" height="21" rx="4.5" fill="#ffd2e2" stroke="#1e0b10" strokeWidth="2.2" />
    {/* Cute pastel stripe */}
    <rect x="5" y="19" width="30" height="7" fill="#fff8fa" />
    {/* Rainbow accent dot */}
    <rect x="7" y="15" width="5" height="2.6" rx="1.2" fill="#a2e3f6" stroke="#1e0b10" strokeWidth="1.2" />
    {/* Flash sparkle */}
    <circle cx="31" cy="16" r="2.2" fill="#ffe066" stroke="#1e0b10" strokeWidth="1.4" />
    <g className="animate-twinkle-star" style={{ transformOrigin: '31px 16px' }}>
      <path d="M31 2 v4 M29 4 h4" stroke="#ffbe0b" strokeWidth="1.8" strokeLinecap="round" />
    </g>
    {/* Big lens */}
    <circle cx="20" cy="22.5" r="7.8" fill="#4f4668" stroke="#1e0b10" strokeWidth="2.1" />
    <circle cx="20" cy="22.5" r="5.3" fill="#8ecae6" stroke="#1e0b10" strokeWidth="1.5" />
    <circle cx="20" cy="22.5" r="2.8" fill="#2b2240" />
    <circle cx="17.8" cy="20.4" r="1.4" fill="#ffffff" />
  </svg>
);

export const PixelLetter: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-label="Lá thư">
    {/* Little floating hearts */}
    <g className="animate-heart-bob">
      <path d="M30 5 c0 -2 3 -2.2 3.2 0 c0.2 -2.2 3.2 -2 3.2 0 c0 2.5 -3.2 4 -3.2 4 s-3.2 -1.5 -3.2 -4 z" fill="#ff4d88" />
    </g>
    {/* Envelope body */}
    <rect x="4" y="11" width="32" height="22" rx="2.5" fill="#fff7ec" stroke="#1e0b10" strokeWidth="2.2" />
    {/* Bottom diagonal folds */}
    <path d="M5 32 L18 21 L22 21 L35 32" fill="#f7e4cf" stroke="#1e0b10" strokeWidth="1.6" strokeLinejoin="round" />
    {/* Top flap */}
    <path d="M4.5 12 L20 24 L35.5 12" fill="#ffe0ea" stroke="#1e0b10" strokeWidth="2" strokeLinejoin="round" />
    {/* Heart wax seal */}
    <circle cx="20" cy="23.5" r="5.2" fill="#e6396b" stroke="#1e0b10" strokeWidth="1.8" />
    <path d="M17.6 22.8 c0 -1.3 2.2 -1.6 2.4 0 c0.2 -1.6 2.4 -1.3 2.4 0 c0 1.8 -2.4 3.1 -2.4 3.1 s-2.4 -1.3 -2.4 -3.1 z" fill="#fff5f8" />
  </svg>
);

export const PixelMysteryBox: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-label="Hộp bí ẩn">
    {/* Sparkles around mystery box */}
    <g className="animate-twinkle-star" style={{ transformOrigin: '8px 9px' }}>
      <path d="M8 5 v6 M5 8 h6" stroke="#ffbe0b" strokeWidth="2" strokeLinecap="round" />
    </g>
    <g className="animate-twinkle-star" style={{ transformOrigin: '33px 11px', animationDelay: '0.6s' }}>
      <path d="M33 7 v6 M30 10 h6" stroke="#c77dff" strokeWidth="2" strokeLinecap="round" />
    </g>
    {/* Bow */}
    <path d="M20 11 C15 3, 9 8, 15 12 Z" fill="#ffd166" stroke="#1e0b10" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M20 11 C25 3, 31 8, 25 12 Z" fill="#ffd166" stroke="#1e0b10" strokeWidth="1.8" strokeLinejoin="round" />
    {/* Box body */}
    <rect x="7" y="16" width="26" height="19" rx="2" fill="#d8b4fe" stroke="#1e0b10" strokeWidth="2.2" />
    {/* Lid */}
    <rect x="5" y="11" width="30" height="7" rx="1.8" fill="#c084fc" stroke="#1e0b10" strokeWidth="2.2" />
    {/* Vertical ribbon */}
    <rect x="17.5" y="11" width="5" height="24" fill="#ffe066" stroke="#1e0b10" strokeWidth="1.8" />
    {/* Glowing ? badge */}
    <circle cx="20" cy="25.5" r="5.8" fill="#ff4d88" stroke="#1e0b10" strokeWidth="1.8" />
    <text
      x="20"
      y="29"
      textAnchor="middle"
      fontSize="9"
      fontWeight="900"
      fill="#fff8d6"
      fontFamily="'Press Start 2P', monospace"
    >
      ?
    </text>
  </svg>
);

export const PixelChristmasTree: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-label="Cây thông Noel">
    {/* Soft twinkling sparkles around the tree */}
    <g className="animate-twinkle-star" style={{ transformOrigin: '7px 14px' }}>
      <path d="M7 10.5 v7 M3.5 14 h7" stroke="#ffd166" strokeWidth="1.9" strokeLinecap="round" />
    </g>
    <g className="animate-twinkle-star" style={{ transformOrigin: '33.5px 12px', animationDelay: '0.7s' }}>
      <path d="M33.5 9 v6 M30.5 12 h6" stroke="#7ce8ff" strokeWidth="1.8" strokeLinecap="round" />
    </g>

    {/* Ground shadow */}
    <ellipse cx="20" cy="35.6" rx="11.5" ry="2.2" fill="rgba(30, 11, 16, 0.16)" />

    {/* Trunk */}
    <rect x="17" y="29" width="6" height="6.5" rx="1" fill="#8b5a2b" stroke="#1e0b10" strokeWidth="1.9" />
    <rect x="18" y="30" width="2" height="4.5" fill="#b07b47" />

    {/* Mini gift boxes tucked at the base */}
    <g>
      <rect x="7.5" y="29.5" width="7.2" height="6" rx="1.1" fill="#ff5d8f" stroke="#1e0b10" strokeWidth="1.7" />
      <rect x="10.4" y="29.5" width="1.6" height="6" fill="#ffe066" />
      <rect x="7.5" y="31.8" width="7.2" height="1.4" fill="#ffe066" />
    </g>
    <g>
      <rect x="25.3" y="30.2" width="6.8" height="5.3" rx="1.1" fill="#70d6ff" stroke="#1e0b10" strokeWidth="1.7" />
      <rect x="28" y="30.2" width="1.5" height="5.3" fill="#fff3a8" />
      <rect x="25.3" y="32.2" width="6.8" height="1.3" fill="#fff3a8" />
    </g>

    {/* Bottom tier */}
    <path
      d="M6.5 29.5 L13.8 20.5 L26.2 20.5 L33.5 29.5 Q20 31.8 6.5 29.5 Z"
      fill="#1b8a57"
      stroke="#1e0b10"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    {/* Subtle emerald highlight */}
    <path
      d="M11 28 L15.5 21.8 L22 21.8 L17.5 28 Z"
      fill="#2fbf7f"
      opacity="0.55"
    />

    {/* Middle tier */}
    <path
      d="M9.5 22.8 L15.6 14.5 L24.4 14.5 L30.5 22.8 Q20 24.8 9.5 22.8 Z"
      fill="#22a166"
      stroke="#1e0b10"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path
      d="M13 21.5 L16.8 15.8 L22 15.8 L18.2 21.5 Z"
      fill="#49d690"
      opacity="0.52"
    />

    {/* Top tier */}
    <path
      d="M12.8 16.2 L20 7.2 L27.2 16.2 Q20 18 12.8 16.2 Z"
      fill="#2ec47b"
      stroke="#1e0b10"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path
      d="M15.4 15.2 L20 9.4 L21.6 15.2 Z"
      fill="#76eca9"
      opacity="0.55"
    />

    {/* Glowing golden tinsel garlands */}
    <path
      d="M14.2 14.8 Q20 17.4 25.4 14.6"
      fill="none"
      stroke="#ffe38a"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeDasharray="1.8 2"
    />
    <path
      d="M11.2 21.6 Q20 24.9 28.8 21.2"
      fill="none"
      stroke="#fff2b2"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeDasharray="2 2.2"
    />
    <path
      d="M8.5 28.2 Q20 31.2 31.2 27.6"
      fill="none"
      stroke="#ffe38a"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeDasharray="2 2.4"
    />

    {/* Cute shiny ornaments / baubles */}
    <circle cx="17.2" cy="14" r="1.8" fill="#ff5d8f" stroke="#1e0b10" strokeWidth="1" />
    <circle cx="22.8" cy="13.8" r="1.6" fill="#ffd166" stroke="#1e0b10" strokeWidth="1" />
    <circle cx="14.5" cy="20.2" r="1.9" fill="#ffd166" stroke="#1e0b10" strokeWidth="1" />
    <circle cx="20.2" cy="19.6" r="1.7" fill="#70d6ff" stroke="#1e0b10" strokeWidth="1" />
    <circle cx="25.8" cy="20.4" r="1.8" fill="#ff4d88" stroke="#1e0b10" strokeWidth="1" />
    <circle cx="12.2" cy="27" r="2" fill="#70d6ff" stroke="#1e0b10" strokeWidth="1" />
    <circle cx="18.2" cy="26.8" r="1.9" fill="#ff5d8f" stroke="#1e0b10" strokeWidth="1" />
    <circle cx="24" cy="26.6" r="2" fill="#ffd166" stroke="#1e0b10" strokeWidth="1" />
    <circle cx="28.6" cy="27.2" r="1.7" fill="#c77dff" stroke="#1e0b10" strokeWidth="1" />
    {/* Glossy dots */}
    <circle cx="11.6" cy="26.3" r="0.6" fill="#ffffff" />
    <circle cx="23.4" cy="25.9" r="0.6" fill="#ffffff" />
    <circle cx="16.6" cy="13.4" r="0.55" fill="#ffffff" />

    {/* Radiant golden star topper */}
    <g className="animate-twinkle-star" style={{ transformOrigin: '20px 5.6px', animationDuration: '2s' }}>
      <circle cx="20" cy="5.6" r="5.2" fill="rgba(255, 214, 102, 0.38)" />
      <polygon
        points="20,0.6 21.6,4.1 25.4,4.5 22.5,7 23.4,10.6 20,8.7 16.6,10.6 17.5,7 14.6,4.5 18.4,4.1"
        fill="#ffe066"
        stroke="#1e0b10"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="5.6" r="1.1" fill="#fffdf0" />
    </g>
  </svg>
);

/* Retro Studio Voice Recorder / Microphone Icon ("Voice của Đạt") */
export const PixelVoiceRecorder: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-label="Voice ghi âm">
    {/* Animated outer sound-wave arcs */}
    <g className="animate-voice-wave-arc" style={{ transformOrigin: '20px 15px' }}>
      <path d="M9.5 10.5 A11.5 11.5 0 0 0 9.5 20.5" fill="none" stroke="#ff4d88" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M30.5 10.5 A11.5 11.5 0 0 1 30.5 20.5" fill="none" stroke="#ff4d88" strokeWidth="1.9" strokeLinecap="round" />
    </g>
    <g className="animate-voice-wave-arc" style={{ transformOrigin: '20px 15px', animationDelay: '0.35s' }}>
      <path d="M6.2 7.5 A15.5 15.5 0 0 0 6.2 23.5" fill="none" stroke="#a855f7" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
      <path d="M33.8 7.5 A15.5 15.5 0 0 1 33.8 23.5" fill="none" stroke="#a855f7" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
    </g>

    {/* Little blinking REC dot */}
    <circle cx="32.5" cy="6.5" r="2.6" fill="#ff2e63" stroke="#1e0b10" strokeWidth="1.3" className="animate-pulse" />

    {/* Mic stand base & stem */}
    <path d="M13 34.5 h14" stroke="#1e0b10" strokeWidth="3.8" strokeLinecap="round" />
    <path d="M13.5 34.5 h13" stroke="#ff85b3" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="18.3" y="27.5" width="3.4" height="6.8" fill="#4f4668" stroke="#1e0b10" strokeWidth="1.7" />

    {/* U-shaped cradle around mic */}
    <path
      d="M12.2 17.5 C12.2 28.2, 27.8 28.2, 27.8 17.5"
      fill="none"
      stroke="#1e0b10"
      strokeWidth="3.6"
      strokeLinecap="round"
    />
    <path
      d="M12.2 17.5 C12.2 28.2, 27.8 28.2, 27.8 17.5"
      fill="none"
      stroke="#ff9ec2"
      strokeWidth="1.7"
      strokeLinecap="round"
    />

    {/* Studio microphone capsule */}
    <rect x="14.2" y="5.8" width="11.6" height="17.4" rx="5.8" fill="#fff0f6" stroke="#1e0b10" strokeWidth="2.1" />
    {/* Top pink-rose mesh gradient cap */}
    <path
      d="M15.3 14.5 V11.6 A4.7 4.7 0 0 1 24.7 11.6 V14.5 Z"
      fill="#ff7aa8"
    />
    {/* Crisp grille lines */}
    <line x1="15.5" y1="10.2" x2="24.5" y2="10.2" stroke="#1e0b10" strokeWidth="1.3" strokeLinecap="round" />
    <line x1="15.2" y1="13" x2="24.8" y2="13" stroke="#1e0b10" strokeWidth="1.3" strokeLinecap="round" />
    <line x1="15.5" y1="15.8" x2="24.5" y2="15.8" stroke="#c084fc" strokeWidth="1.3" strokeLinecap="round" />
    <line x1="16.2" y1="18.6" x2="23.8" y2="18.6" stroke="#c084fc" strokeWidth="1.3" strokeLinecap="round" />

    {/* Tiny glossy shine on mic */}
    <rect x="16.4" y="7.8" width="1.8" height="4.2" rx="0.9" fill="#ffffff" opacity="0.72" />

    {/* Tiny sparkle accent top-left */}
    <g className="animate-twinkle-star" style={{ transformOrigin: '7.5px 6px' }}>
      <path d="M7.5 3.5 v5 M5 6 h5" stroke="#ffd166" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  </svg>
);

/* Pixel star (for Image 2) */
export const PixelStar: React.FC<{ color: string; size?: number; className?: string; style?: React.CSSProperties }> = ({
  color,
  size = 18,
  className = '',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 11 11"
    className={`pixelated ${className}`}
    style={style}
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="4" y="0" width="3" height="2" fill="#1e0b10" />
    <rect x="3" y="2" width="5" height="2" fill="#1e0b10" />
    <rect x="0" y="3" width="11" height="3" fill="#1e0b10" />
    <rect x="1" y="6" width="9" height="2" fill="#1e0b10" />
    <rect x="2" y="8" width="3" height="3" fill="#1e0b10" />
    <rect x="6" y="8" width="3" height="3" fill="#1e0b10" />
    {/* Fill */}
    <rect x="5" y="1" width="1" height="2" fill={color} />
    <rect x="4" y="3" width="3" height="1" fill={color} />
    <rect x="1" y="4" width="9" height="1" fill={color} />
    <rect x="2" y="5" width="7" height="2" fill={color} />
    <rect x="3" y="7" width="5" height="1" fill={color} />
    <rect x="3" y="8" width="2" height="2" fill={color} />
    <rect x="6" y="8" width="2" height="2" fill={color} />
  </svg>
);

/* Big crisp 4-point white sparkle (like Image 2) */
export const FourPointSparkle: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-14 h-14',
  color = '#ffffff',
}) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <path d="M20 0 L24 16 L40 20 L24 24 L20 40 L16 24 L0 20 L16 16 Z" fill={color} />
  </svg>
);
