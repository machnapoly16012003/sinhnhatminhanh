import React, { useEffect, useRef, useState } from 'react';
import {
  PixelBouquet,
  PixelCake,
  PixelDaisyCorner,
  PixelGiftBox,
  PixelHeart,
  PixelHeartCup,
  PixelMiniTree,
  PixelStreamerTop,
} from './PixelArt';
import { soundBox } from './musicBox';

interface RetroDialogsProps {
  onLoadComplete: () => void;
}

interface DialogFrame {
  id: number;
  title: string;
  text: string;
  illustration: React.ReactNode;
  accent: string;
}

const DIALOG_FRAMES: DialogFrame[] = [
  {
    id: 1,
    title: 'wish_01.msg',
    text: 'Hello ng được chọn cho ngày hnay nha!\nMinh Anh chuẩn bị coi này của của Đạt nha MinhAnhiuuooii?',
    illustration: <PixelCake className="h-32 w-28 sm:h-36 sm:w-32" />,
    accent: '#ff5c93',
  },
  {
    id: 2,
    title: 'wish_02.msg',
    text: 'Cảm ơn Minh Anh vì đã luôn đáng yêu,cute,dethuong,lovely, xinh dep tuyet voi\nchúc em ăn no ngủ kỹ đi làm dui dẻ, sống mạnh khỏe , hanh phúc hơn tỷ lần nha, chúc em trúng số nữa',
    illustration: <PixelGiftBox className="h-28 w-28 sm:h-32 sm:w-32" />,
    accent: '#ff7aa8',
  },
  {
    id: 3,
    title: 'wish_03.msg',
    text: 'Tuổi mới chúc em luôn bình an,\năn ngon ngủ kỹ, cười khung cười điên mỗi ngày nữa!',
    illustration: <PixelBouquet className="h-28 w-28 sm:h-32 sm:w-32" />,
    accent: '#c084fc',
  },
  {
    id: 4,
    title: 'wish_04.msg',
    text: 'Anh mong là mọi điều mà em mong muốn ở bây giờ ,\nsẽ được ông trời nghe ròi ổng cho em hết mấy thứ em muốn. <3 mãi iu',
    illustration: <PixelHeartCup className="h-28 w-28 sm:h-32 sm:w-32" />,
    accent: '#ff6b9d',
  },
  {
    id: 5,
    title: 'ready_noel.exe',
    text: 'Tới đây là xong ròi giờ mình tới cái khác nha!\nNoeliuuoiiii mở tiếp nhaa!!!!',
    illustration: <PixelMiniTree className="h-28 w-28 sm:h-32 sm:w-32" />,
    accent: '#46a758',
  },
];

const LOAD_BLOCKS = 18;
const LOAD_MESSAGES = [
  'Đang gói quà cho Minh Anh...',
  'Đang thắp nến sinh nhật 25/12...',
  'Đang bơm bong bóng bay thật xinh...',
  'Sắp xong rồi nè! Đợi xíu nha ✨',
  'Sẵn sàng rồi!! Happy Birthday! 🎉',
];

const BLOCK_COLORS = [
  '#ffb3c6',
  '#ffa3be',
  '#ff92b6',
  '#ff80ad',
  '#ff6ea4',
  '#ff5c9b',
  '#ff4c92',
  '#ff70a6',
  '#ff9770',
  '#ffd670',
  '#ffe066',
  '#c7a4ff',
  '#b68cff',
  '#a580ff',
  '#8ecae6',
  '#70c4ff',
  '#66d9a8',
  '#ff4d88',
];

export const RetroDialogs: React.FC<RetroDialogsProps> = ({ onLoadComplete }) => {
  const [step, setStep] = useState(0);
  const [typedCount, setTypedCount] = useState(0);
  const [noBubble, setNoBubble] = useState(false);
  const [noShake, setNoShake] = useState(false);
  const [burstHearts, setBurstHearts] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0); // 0 -> 100
  const [activeRunner, setActiveRunner] = useState(0);
  const heartIdRef = useRef(0);

  const currentFrame = DIALOG_FRAMES[step];
  const fullText = currentFrame.text;
  const isTypingDone = typedCount >= fullText.length;

  // Typewriter animation on frame change
  useEffect(() => {
    setTypedCount(0);
    const timer = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= fullText.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 18);
    return () => window.clearInterval(timer);
  }, [step, fullText]);

  // Segmented block loading progression
  useEffect(() => {
    if (!isLoading) return;
    let current = 0;
    const progressTimer = window.setInterval(() => {
      current += 2;
      if (current >= 100) {
        current = 100;
        setLoadProgress(100);
        window.clearInterval(progressTimer);
        soundBox.celebrate();
        window.setTimeout(() => {
          onLoadComplete();
        }, 650);
      } else {
        setLoadProgress(current);
      }
    }, 68);

    const runnerTimer = window.setInterval(() => {
      setActiveRunner((r) => (r + 1) % LOAD_BLOCKS);
    }, 110);

    return () => {
      window.clearInterval(progressTimer);
      window.clearInterval(runnerTimer);
    };
  }, [isLoading, onLoadComplete]);

  const spawnMiniHearts = () => {
    const base = heartIdRef.current;
    heartIdRef.current += 5;
    const created = Array.from({ length: 5 }, (_, i) => ({
      id: base + i,
      x: -45 + i * 24 + (i % 2 === 0 ? -4 : 6),
      y: -10 - (i % 3) * 14,
    }));
    setBurstHearts((prev) => [...prev, ...created]);
    window.setTimeout(() => {
      setBurstHearts((prev) => prev.filter((h) => !created.some((c) => c.id === h.id)));
    }, 850);
  };

  const handleOk = () => {
    if (!isTypingDone) {
      setTypedCount(fullText.length);
      soundBox.click();
      return;
    }
    if (step < DIALOG_FRAMES.length - 1) {
      soundBox.click();
      spawnMiniHearts();
      setStep((s) => s + 1);
      setNoBubble(false);
    }
  };

  const handleNo = () => {
    if (step > 0) {
      soundBox.click();
      setStep((s) => s - 1);
      setNoBubble(false);
    } else {
      soundBox.error();
      setNoShake(true);
      setNoBubble(true);
      window.setTimeout(() => setNoShake(false), 420);
      window.setTimeout(() => setNoBubble(false), 2100);
    }
  };

  const handleStartLoad = () => {
    soundBox.click();
    spawnMiniHearts();
    setIsLoading(true);
  };

  const handleCardClick = () => {
    if (!isTypingDone && !isLoading) {
      setTypedCount(fullText.length);
    }
  };

  // How many background stacked frames to show behind current window (always 2–3 like Image 1!)
  const backStackCount = Math.min(2 + (step > 1 ? 1 : 0), 3);
  const filledBlocks = Math.round((loadProgress / 100) * LOAD_BLOCKS);
  const loadMsgIndex = Math.min(
    LOAD_MESSAGES.length - 1,
    Math.floor((loadProgress / 100) * (LOAD_MESSAGES.length - 0.01))
  );

  return (
    <div className="animate-screen-in fixed inset-0 z-20 flex items-center justify-center overflow-hidden bg-retro-cream px-4 py-6">
      {/* Subtle vintage corner vignettes & tiny ambient dots */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        {[
          { top: '12%', left: '10%', bg: '#ffb3c6' },
          { top: '20%', right: '14%', bg: '#ffd166' },
          { bottom: '18%', left: '14%', bg: '#c7a4ff' },
          { bottom: '14%', right: '11%', bg: '#98e2c6' },
        ].map((d, idx) => (
          <span
            key={idx}
            className="animate-twinkle-star absolute h-2.5 w-2.5 border border-[#1e0b10]/60"
            style={{
              top: d.top,
              left: d.left,
              right: d.right,
              bottom: d.bottom,
              backgroundColor: d.bg,
              animationDelay: `${idx * 0.6}s`,
            }}
          />
        ))}
      </div>

      {/* Stacked Retro Windows Container */}
      {!isLoading ? (
        <div className="relative w-full max-w-[630px]">
          {/* Cascading background burgundy windows (matching Image 1!) */}
          {Array.from({ length: backStackCount }).map((_, idx) => {
            const layer = backStackCount - idx; // deepest first
            const offsetX = -layer * 20;
            const offsetY = -layer * 22;
            return (
              <div
                key={`back-${layer}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden rounded-[2px] border-[2.5px] border-[#1e0b10] bg-[#6e101f] shadow-[0_12px_24px_rgba(60,12,24,0.16)] sm:block"
                style={{
                  transform: `translate(${offsetX}px, ${offsetY}px)`,
                  opacity: 0.96 - layer * 0.04,
                }}
              >
                {/* Fake title bar with [_] [x] */}
                <div className="flex h-7 items-center justify-end gap-1 px-2">
                  <span className="flex h-4 w-4 items-center justify-center border border-[#1e0b10] bg-[#f4efe5] text-[10px] leading-none font-bold text-[#1e0b10]">
                    _
                  </span>
                  <span className="flex h-4 w-4 items-center justify-center border border-[#1e0b10] bg-[#f4efe5] text-[10px] leading-none font-bold text-[#1e0b10]">
                    ×
                  </span>
                </div>
                <div className="mx-[7px] mb-[7px] h-[calc(100%-35px)] border-2 border-[#1e0b10] bg-[#f8f5ef]/95" />
              </div>
            );
          })}

          {/* Mobile compact stack backing */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-2.5 -translate-y-2.5 rounded-[2px] border-[2.5px] border-[#1e0b10] bg-[#6e101f] sm:hidden"
          />

          {/* Active Front Retro Dialog Window */}
          <div
            key={currentFrame.id}
            onClick={handleCardClick}
            className={`relative rounded-[2px] border-[2.5px] border-[#1e0b10] bg-[#6e101f] p-[7px] pt-0 shadow-[0_18px_40px_rgba(58,12,22,0.28)] ${
              noShake ? 'animate-envelope-shake' : ''
            }`}
            style={
              {
                '--dx': '0px',
                '--dy': '0px',
                animation: noShake ? undefined : 'dialogPop 0.42s cubic-bezier(0.22, 1.3, 0.36, 1) both',
              } as React.CSSProperties
            }
          >
            {/* Title Bar */}
            <div className="flex h-8 items-center justify-between px-1.5">
              <div className="flex items-center gap-2">
                <span className="font-retro text-lg tracking-wider text-[#fce8ed] opacity-95">
                  {currentFrame.title}
                </span>
                <span className="rounded bg-[#4c0a15] px-1.5 py-0.5 font-retro-mono text-[10px] font-semibold text-[#ffd6e0]">
                  {step + 1}/{DIALOG_FRAMES.length}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="flex h-4.5 w-4.5 items-center justify-center border border-[#1e0b10] bg-[#f4efe5] font-mono text-xs leading-none font-bold text-[#1e0b10]">
                  _
                </span>
                <span className="flex h-4.5 w-4.5 items-center justify-center border border-[#1e0b10] bg-[#f4efe5] font-mono text-xs leading-none font-bold text-[#1e0b10]">
                  ×
                </span>
              </div>
            </div>

            {/* Inner Cream Paper Body */}
            <div className="retro-paper relative min-h-[295px] border-2 border-[#1e0b10] px-4 pt-2 pb-5 sm:min-h-[325px] sm:px-7">
              {/* Top festive streamers & party hat (matching Image 1!) */}
              <PixelStreamerTop className="mx-auto mb-1 h-10 w-full max-w-[420px] sm:h-12" />

              {/* Content Row: Illustration left + Message right */}
              <div className="flex flex-col items-center gap-4 pt-1 sm:flex-row sm:items-center sm:gap-6">
                {/* Left illustration */}
                <div className="animate-float-slow flex shrink-0 items-center justify-center sm:w-[155px]">
                  {currentFrame.illustration}
                </div>

                {/* Right message text */}
                <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
                  <p className="min-h-[78px] whitespace-pre-line font-retro-mono text-[14.5px] leading-[1.75] font-semibold text-[#231015] sm:min-h-[90px] sm:text-[15.5px]">
                    {fullText.slice(0, typedCount)}
                    {!isTypingDone && (
                      <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-[#6e101f] align-middle" />
                    )}
                  </p>
                  {!isTypingDone && (
                    <span className="mt-1 text-[10px] font-medium text-[#8b6b73]">
                      (bấm vào khung để hiện hết chữ nha)
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="relative mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-8">
                {/* Floating mini hearts burst */}
                <div className="pointer-events-none absolute -top-6 left-1/2 z-20 -translate-x-1/2">
                  {burstHearts.map((h) => (
                    <span
                      key={h.id}
                      className="absolute"
                      style={{
                        left: `${h.x}px`,
                        top: `${h.y}px`,
                        animation: 'speechPop 0.8s ease forwards',
                      }}
                    >
                      <PixelHeart filled color="#ff4d88" className="h-4 w-4" />
                    </span>
                  ))}
                </div>

                {step < DIALOG_FRAMES.length - 1 ? (
                  <>
                    {/* OK button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOk();
                      }}
                      className="retro-btn w-36 cursor-pointer bg-[#efe7d8] py-2 font-retro-mono text-sm font-bold text-[#1e0b10] hover:bg-[#ffe5ee] sm:w-40"
                    >
                      OK
                    </button>

                    {/* No button with cute floating outline heart above (Image 1!) */}
                    <div className="relative">
                      <PixelHeart
                        filled={false}
                        color="#9b1530"
                        className="animate-heart-bob pointer-events-none absolute -top-5.5 left-1/2 h-4 w-4 -translate-x-1/2"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNo();
                        }}
                        className="retro-btn w-36 cursor-pointer bg-[#efe7d8] py-2 font-retro-mono text-sm font-bold text-[#1e0b10] hover:bg-[#f3dede] sm:w-40"
                      >
                        No
                      </button>

                      {/* Playful bubble when clicking No on frame 1 */}
                      {noBubble && (
                        <div
                          className="pointer-events-none absolute -top-14 left-1/2 z-30 whitespace-nowrap rounded-lg border-2 border-[#1e0b10] bg-[#fff5f8] px-3 py-1 text-[11px] font-bold text-[#8c1632] shadow-md"
                          style={{ animation: 'speechPop 2.1s ease forwards' }}
                        >
                          Hong cho lùi đâu, bấm OK đi mà 🥺
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  /* FINAL FRAME 5: Prominent "MINHANH BẤM ĐỂ LOAD" button + subtle No to go back */
                  <div className="flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStartLoad();
                      }}
                      className="retro-btn animate-pulse-soft cursor-pointer bg-gradient-to-r from-[#ff6a9e] via-[#ff4d88] to-[#ff6a9e] px-5 py-3 font-retro-mono text-[13px] font-bold tracking-wide text-white uppercase sm:px-7 sm:text-sm"
                    >
                      MINHANH BẤM ĐỂ LOAD ✨
                    </button>

                    <div className="relative">
                      <PixelHeart
                        filled={false}
                        color="#9b1530"
                        className="animate-heart-bob pointer-events-none absolute -top-5 left-1/2 h-4 w-4 -translate-x-1/2"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNo();
                        }}
                        className="retro-btn w-32 cursor-pointer bg-[#efe7d8] py-2.5 font-retro-mono text-xs font-bold text-[#1e0b10] hover:bg-[#f3dede]"
                      >
                        No
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom corner pixel daisies & confetti squares (matching Image 1!) */}
              <div className="pointer-events-none absolute right-3 bottom-2.5 left-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PixelDaisyCorner className="h-5 w-5" />
                  <PixelDaisyCorner className="h-3.5 w-3.5 opacity-80" />
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 border border-[#1e0b10] bg-[#a2e3f6]" />
                  <span className="h-2.5 w-2.5 border border-[#1e0b10] bg-[#ffb3c6]" />
                  <span className="h-2.5 w-2.5 border border-[#1e0b10] bg-[#d0bfff]" />
                  <span className="h-2.5 w-2.5 border border-[#1e0b10] bg-[#ffe066]" />
                </div>
                <PixelDaisyCorner className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* Step progress mini dots underneath */}
          <div className="mt-5 flex items-center justify-center gap-2">
            {DIALOG_FRAMES.map((f, i) => (
              <span
                key={f.id}
                className="h-2.5 w-2.5 border border-[#1e0b10] transition-all duration-300"
                style={{
                  backgroundColor: i === step ? '#6e101f' : i < step ? '#ff85b3' : '#f4efe5',
                  transform: i === step ? 'scale(1.25)' : 'scale(1)',
                }}
              />
            ))}
          </div>
        </div>
      ) : (
        /* SEGMENTED PIXEL BLOCK LOADING VIEW ("cục cục chạy ngang qua") */
        <div
          className="relative w-full max-w-[540px] rounded-[2px] border-[2.5px] border-[#1e0b10] bg-[#6e101f] p-[7px] pt-0 shadow-[0_18px_40px_rgba(58,12,22,0.28)]"
          style={{ animation: 'dialogPop 0.35s cubic-bezier(0.22, 1.3, 0.36, 1) both' }}
        >
          {/* Header */}
          <div className="flex h-8 items-center justify-between px-1.5">
            <span className="font-retro text-lg tracking-wider text-[#fce8ed]">LOADING_BIRTHDAY.EXE</span>
            <div className="flex items-center gap-1">
              <span className="flex h-4.5 w-4.5 items-center justify-center border border-[#1e0b10] bg-[#f4efe5] font-mono text-xs font-bold text-[#1e0b10]">
                _
              </span>
              <span className="flex h-4.5 w-4.5 items-center justify-center border border-[#1e0b10] bg-[#f4efe5] font-mono text-xs font-bold text-[#1e0b10]">
                ×
              </span>
            </div>
          </div>

          <div className="retro-paper relative flex flex-col items-center border-2 border-[#1e0b10] px-5 py-7 sm:px-8">
            {/* Cute bouncing pixel cake moving horizontally as it loads */}
            <div className="relative mb-3 h-20 w-full">
              <div
                className="absolute bottom-0 transition-all duration-150"
                style={{
                  left: `calc(${Math.min(88, Math.max(4, loadProgress * 0.84))}% - 26px)`,
                }}
              >
                <PixelCake className="animate-heart-bob h-20 w-16" />
              </div>
            </div>

            {/* Title */}
            <div className="mb-1.5 flex items-center gap-2 font-pixel-title text-xs tracking-wider text-[#6e101f] sm:text-sm">
              <span>LOADING</span>
              <span className="inline-block animate-bounce">.</span>
              <span className="inline-block animate-bounce" style={{ animationDelay: '0.15s' }}>
                .
              </span>
              <span className="inline-block animate-bounce" style={{ animationDelay: '0.3s' }}>
                .
              </span>
            </div>

            {/* Status subtitle */}
            <p className="mb-4 text-center font-retro-mono text-xs font-semibold text-[#5a2c38] sm:text-[13px]">
              {LOAD_MESSAGES[loadMsgIndex]}
            </p>

            {/* Segmented Block Bar ("cục cục chạy ngang qua") */}
            <div className="w-full rounded-[2px] border-[2.5px] border-[#1e0b10] bg-[#2a141b] p-1.5 shadow-[inset_0_2px_0_rgba(0,0,0,0.45)]">
              <div
                className="grid gap-1 sm:gap-1.5"
                style={{ gridTemplateColumns: `repeat(${LOAD_BLOCKS}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: LOAD_BLOCKS }).map((_, i) => {
                  const isFilled = i < filledBlocks;
                  const isRunnerGlow = !isFilled && (i === activeRunner || i === (activeRunner + 1) % LOAD_BLOCKS);
                  return (
                    <div
                      key={i}
                      className="h-7 rounded-[1px] border border-[#1e0b10]/70 transition-all duration-150 sm:h-8"
                      style={{
                        backgroundColor: isFilled
                          ? BLOCK_COLORS[i % BLOCK_COLORS.length]
                          : isRunnerGlow
                          ? '#7a4557'
                          : '#3d212a',
                        boxShadow: isFilled
                          ? 'inset 0 2px 0 rgba(255,255,255,0.55), 0 0 8px rgba(255,110,164,0.45)'
                          : 'none',
                        transform: isFilled && i === filledBlocks - 1 ? 'scaleY(1.12)' : 'scaleY(1)',
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Percentage readout */}
            <div className="mt-3 flex w-full items-center justify-between font-retro-mono text-xs font-bold text-[#6e101f]">
              <span>25/12/2026</span>
              <span className="font-pixel-title text-[11px]">{loadProgress}%</span>
            </div>

            {/* Bottom corner daisies */}
            <div className="pointer-events-none absolute right-3 bottom-2 left-3 flex justify-between">
              <PixelDaisyCorner className="h-4 w-4" />
              <PixelDaisyCorner className="h-4 w-4" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
