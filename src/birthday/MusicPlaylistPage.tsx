import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Disc3,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import anhdatPhoto from '../img/anhdat.jpg';
import minhanhPhoto from '../img/minhanh1.jpg';
import { FourPointSparkle, PixelHeart, PixelStar } from './PixelArt';
import { soundBox } from './musicBox';

interface Track {
  id: number;
  videoId: string;
  title: string;
  artist: string;
  tag: string;
}

const PLAYLIST: Track[] = [
  {
    id: 1,
    videoId: '5A-dqn8aHGQ',
    title: 'Kẻ Mộng Mơ',
    artist: 'Reddy',
    tag: '01',
  },
  {
    id: 2,
    videoId: '_XX248bq6Pw',
    title: '02. Vùng An Toàn',
    artist: 'B Ray (ft. V#) - Prod. Hipz',
    tag: '02',
  },
  {
    id: 3,
    videoId: 'gJAbDSse5WM',
    title: 'Tìm em',
    artist: 'Hngle ft. Bảo Anh',
    tag: '03',
  },
  {
    id: 4,
    videoId: '5PvzGDU8WjM',
    title: 'Không Thể Say',
    artist: 'HIEUTHUHAI',
    tag: '04',
  },
  {
    id: 5,
    videoId: '8E9CUCVIHWI',
    title: '07. MÌNH ANH THÔI',
    artist: 'NEGAV (feat. SOOBIN)',
    tag: '05',
  },
];

/* Minimal typed interface for YouTube IFrame API (zero extra packages) */
interface YTPlayerInstance {
  loadVideoById: (videoId: string) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  destroy: () => void;
  getPlayerState: () => number;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    config: {
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window'));
  }
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const existing = document.getElementById('yt-iframe-api');
    const prevCallback = window.onYouTubeIframeAPIReady;

    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      if (window.YT && window.YT.Player) {
        resolve(window.YT);
      } else {
        reject(new Error('YT API unavailable'));
      }
    };

    if (!existing) {
      const script = document.createElement('script');
      script.id = 'yt-iframe-api';
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error('Failed to load YouTube API'));
      };
      document.head.appendChild(script);
    }

    // Safety timeout in case script is blocked offline
    window.setTimeout(() => {
      if (!window.YT || !window.YT.Player) {
        ytApiPromise = null;
        reject(new Error('YouTube API timed out'));
      }
    }, 6500);
  });

  return ytApiPromise;
}

function getThumbUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

interface MusicPlaylistPageProps {
  onBack: () => void;
  onStartMedia?: () => void;
}

export const MusicPlaylistPage: React.FC<MusicPlaylistPageProps> = ({
  onBack,
  onStartMedia,
}) => {
  const [phase, setPhase] = useState<'opening' | 'fading' | 'open'>('opening');
  const [activeIndex, setActiveIndex] = useState(0);
  const [playerActivated, setPlayerActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [useFallbackIframe, setUseFallbackIframe] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  const playerMountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const playerReadyRef = useRef(false);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const currentTrack = PLAYLIST[activeIndex];

  // Vinyl opening animation curtain sequence
  useEffect(() => {
    if (phase === 'open') return;
    const t1 = window.setTimeout(() => {
      setPhase('fading');
    }, 1500);
    const t2 = window.setTimeout(() => {
      setPhase('open');
    }, 1980);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [phase === 'open']);

  // Destroy YouTube player cleanly on unmount
  useEffect(() => {
    return () => {
      try {
        playerRef.current?.destroy();
      } catch {
        // ignore cleanup error
      }
      playerRef.current = null;
      playerReadyRef.current = false;
    };
  }, []);

  // Create YT Player once user activates playback (click track / Play / banner)
  useEffect(() => {
    if (!playerActivated || useFallbackIframe) return;
    if (playerRef.current) return;

    let cancelled = false;
    const mount = playerMountRef.current;
    if (!mount) return;

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !playerMountRef.current) return;
        const container = document.createElement('div');
        container.className = 'h-full w-full';
        playerMountRef.current.innerHTML = '';
        playerMountRef.current.appendChild(container);

        playerRef.current = new YT.Player(container, {
          videoId: PLAYLIST[activeIndexRef.current].videoId,
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: 1,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            iv_load_policy: 3,
            origin: window.location.origin,
          },
          events: {
            onReady: (e) => {
              if (cancelled) return;
              playerReadyRef.current = true;
              e.target.playVideo();
            },
            onStateChange: (e) => {
              if (cancelled) return;
              if (e.data === YT.PlayerState.PLAYING) {
                setIsPlaying(true);
              } else if (
                e.data === YT.PlayerState.PAUSED ||
                e.data === YT.PlayerState.BUFFERING
              ) {
                if (e.data === YT.PlayerState.PAUSED) {
                  setIsPlaying(false);
                }
              } else if (e.data === YT.PlayerState.ENDED) {
                // Auto advance to next song in playlist!
                const nextIdx = (activeIndexRef.current + 1) % PLAYLIST.length;
                setActiveIndex(nextIdx);
                playerRef.current?.loadVideoById(PLAYLIST[nextIdx].videoId);
              }
            },
            onError: () => {
              if (cancelled) return;
              setUseFallbackIframe(true);
              setIsPlaying(true);
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          setUseFallbackIframe(true);
          setIsPlaying(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [playerActivated, useFallbackIframe]);

  const playTrackAt = useCallback(
    (index: number) => {
      soundBox.click();
      onStartMedia?.();
      const target = PLAYLIST[index];
      setActiveIndex(index);

      if (!playerActivated) {
        setPlayerActivated(true);
        setIsPlaying(true);
        return;
      }

      if (useFallbackIframe) {
        setIframeKey((k) => k + 1);
        setIsPlaying(true);
        return;
      }

      if (playerRef.current && playerReadyRef.current) {
        try {
          playerRef.current.loadVideoById(target.videoId);
          setIsPlaying(true);
        } catch {
          setUseFallbackIframe(true);
          setIframeKey((k) => k + 1);
          setIsPlaying(true);
        }
      } else {
        setIsPlaying(true);
      }
    },
    [onStartMedia, playerActivated, useFallbackIframe]
  );

  const handleTogglePlay = useCallback(() => {
    soundBox.click();
    if (!playerActivated) {
      onStartMedia?.();
      setPlayerActivated(true);
      setIsPlaying(true);
      return;
    }

    if (useFallbackIframe) {
      // Fallback iframe doesn't expose JS pause, so toggle cleanly by re-showing poster
      setPlayerActivated(false);
      setIsPlaying(false);
      return;
    }

    const player = playerRef.current;
    if (!player || !playerReadyRef.current) return;

    if (isPlaying) {
      player.pauseVideo();
      setIsPlaying(false);
    } else {
      onStartMedia?.();
      player.playVideo();
      setIsPlaying(true);
    }
  }, [isPlaying, onStartMedia, playerActivated, useFallbackIframe]);

  const handlePrev = useCallback(() => {
    const prevIdx = (activeIndex - 1 + PLAYLIST.length) % PLAYLIST.length;
    playTrackAt(prevIdx);
  }, [activeIndex, playTrackAt]);

  const handleNext = useCallback(() => {
    const nextIdx = (activeIndex + 1) % PLAYLIST.length;
    playTrackAt(nextIdx);
  }, [activeIndex, playTrackAt]);

  const handleReplayIntro = useCallback(() => {
    soundBox.click();
    if (playerRef.current && playerReadyRef.current) {
      try {
        playerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }
    setIsPlaying(false);
    setPhase('opening');
  }, []);

  const handleClose = useCallback(() => {
    soundBox.click();
    try {
      playerRef.current?.destroy();
    } catch {
      // ignore
    }
    playerRef.current = null;
    playerReadyRef.current = false;
    onBack();
  }, [onBack]);

  return (
    <div
      className="animate-screen-in fixed inset-0 z-20 flex flex-col items-center justify-center overflow-y-auto px-3 py-15 sm:px-6 sm:py-10"
      style={{
        background:
          'linear-gradient(135deg, #c6e8fb 0%, #f7d9eb 48%, #e4d4ff 100%)',
      }}
    >
      {/* Dreamy pastel bokeh ambient glows */}
      <div className="pointer-events-none fixed -top-20 left-8 h-72 w-72 rounded-full bg-white/50 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-24 right-8 h-80 w-80 rounded-full bg-[#ffb8d4]/45 blur-3xl" />
      <div className="pointer-events-none fixed top-1/3 left-1/4 h-56 w-56 rounded-full bg-[#b8e4ff]/45 blur-3xl" />

      {/* Background twinkling stars */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {[
          { top: '8%', left: '9%', color: '#ff8fb8', size: 22, delay: '0s' },
          { top: '12%', right: '11%', color: '#fff4a8', size: 24, delay: '0.5s' },
          { bottom: '10%', left: '12%', color: '#b89aff', size: 22, delay: '1.1s' },
          { bottom: '12%', right: '9%', color: '#70d6ff', size: 20, delay: '0.3s' },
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

      {/* Top-Left Replay Disc Intro pill */}
      {phase === 'open' && (
        <div className="fixed top-3.5 left-3.5 z-40 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleClose}
            className="retro-btn flex cursor-pointer items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 font-retro-mono text-[11px] font-bold text-[#5d2038] backdrop-blur-sm hover:bg-[#ffe4ef]"
            title="Quay lại chọn quà"
          >
            <span>← Chọn quà</span>
          </button>
          <button
            type="button"
            onClick={handleReplayIntro}
            className="retro-btn hidden cursor-pointer items-center gap-1 rounded-full bg-white/85 px-2.5 py-1.5 font-retro-mono text-[10.5px] font-bold text-[#7a2042] backdrop-blur-sm hover:bg-[#ffe8f1] sm:flex"
            title="Xem lại hiệu ứng mở đĩa nhạc"
          >
            <Disc3 className="h-3.5 w-3.5" />
            <span>Mở lại đĩa</span>
          </button>
        </div>
      )}

      {/* MAIN RETRO CREAM WINDOW (matching uploaded reference screenshot!) */}
      <div
        className={`relative z-10 my-auto w-full max-w-[980px] rounded-[6px] border-[2.5px] border-[#1e0b10]/90 bg-[#f6f1e6] p-2.5 shadow-[0_24px_60px_rgba(48,14,26,0.28)] transition-all duration-700 sm:p-4 ${
          phase === 'open'
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-6 scale-95 opacity-0'
        }`}
      >
        {/* Top-right retro window buttons [_] [×] matching reference image */}
        <div className="mb-2 flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Disc3
              className={`h-4 w-4 text-[#7d1c2e] ${isPlaying ? 'animate-spin' : ''}`}
              style={{ animationDuration: '3.2s' }}
            />
            <span className="font-retro text-lg leading-none tracking-wider text-[#6e101f]">
              dia_nhac_2512.playlist
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleReplayIntro}
              aria-label="Thu nhỏ / Mở lại đĩa"
              title="Mở lại hiệu ứng đĩa nhạc"
              className="flex h-5 w-5 cursor-pointer items-center justify-center border border-[#1e0b10] bg-[#fffdf8] font-mono text-xs leading-none font-bold text-[#1e0b10] hover:bg-[#ffe4ef]"
            >
              _
            </button>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Đóng playlist"
              title="Quay lại chọn quà"
              className="flex h-5 w-5 cursor-pointer items-center justify-center border border-[#1e0b10] bg-[#fffdf8] font-mono text-xs leading-none font-bold text-[#1e0b10] hover:bg-[#ffd1e3]"
            >
              ×
            </button>
          </div>
        </div>

        {/* Inner hairline burgundy border frame (exact reference look!) */}
        <div className="retro-paper relative rounded-[3px] border-[1.5px] border-[#8b2234]/80 px-3.5 py-5 sm:px-7 sm:py-7">
          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[1.28fr_0.92fr] lg:gap-7">
            {/* LEFT PANEL: Deep Burgundy Spotify-Style Playlist Card */}
            <div
              className="overflow-hidden rounded-[14px] p-4 text-white shadow-[0_18px_40px_rgba(32,5,12,0.42)] sm:p-5"
              style={{
                background:
                  'linear-gradient(165deg, #741c2d 0%, #460e19 46%, #1f060b 100%)',
              }}
            >
              {/* Header: 2x2 Cover Collage + Title + Playback Controls */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  {/* 2x2 square cover collage matching reference image */}
                  <div className="grid h-[78px] w-[78px] shrink-0 grid-cols-2 grid-rows-2 overflow-hidden rounded-[10px] border border-white/15 bg-[#2a0710] shadow-lg sm:h-[90px] sm:w-[90px]">
                    <img
                      src={minhanhPhoto}
                      alt="Minh Anh"
                      className="h-full w-full object-cover object-top"
                    />
                    <img
                      src={anhdatPhoto}
                      alt="Đạt"
                      className="h-full w-full object-cover object-center"
                    />
                    <img
                      src={getThumbUrl(PLAYLIST[0].videoId)}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                    <img
                      src={getThumbUrl(PLAYLIST[4].videoId)}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Title & Subtitle */}
                  <div className="min-w-0">
                    <h1 className="truncate text-2xl leading-tight font-extrabold tracking-tight text-white sm:text-[27px]">
                      Songs for you!
                    </h1>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-white/75">
                      <span className="rounded bg-white/15 px-1.5 py-0.5 text-[9.5px] font-bold tracking-wide text-[#ffd6e6] uppercase">
                        for you
                      </span>
                      <span>from Đạt • 5 songs</span>
                    </div>
                  </div>
                </div>

                {/* Prev / Next / Big White Play-Pause Button */}
                <div className="flex items-center justify-end gap-2.5 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Bài trước"
                    title="Bài trước"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white active:scale-95"
                  >
                    <SkipBack className="h-4 w-4 fill-current" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Bài tiếp theo"
                    title="Bài tiếp theo"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white active:scale-95"
                  >
                    <SkipForward className="h-4 w-4 fill-current" />
                  </button>
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? 'Tạm dừng' : 'Phát nhạc'}
                    title={isPlaying ? 'Tạm dừng' : 'Phát nhạc'}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-[#2f0812] shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition hover:scale-105 active:scale-95"
                  >
                    {isPlaying ? (
                      <Pause className="h-5 w-5 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    )}
                  </button>
                </div>
              </div>

              {/* Subtle Divider */}
              <div className="my-4 h-px w-full bg-white/15" />

              {/* 5 Track Rows */}
              <div className="flex flex-col gap-1">
                {PLAYLIST.map((track, idx) => {
                  const isActive = idx === activeIndex;
                  const showPlayingState = isActive && playerActivated && isPlaying;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => playTrackAt(idx)}
                      className={`group flex w-full cursor-pointer items-center gap-3 rounded-[9px] px-2.5 py-2.5 text-left transition-all duration-150 sm:px-3 ${
                        isActive
                          ? 'bg-white/12 shadow-[inset_0_0_0_1px_rgba(255,180,210,0.22)]'
                          : 'hover:bg-white/8'
                      }`}
                    >
                      {/* Track Number / Playing Indicator */}
                      <div className="flex w-6 shrink-0 items-center justify-center">
                        {showPlayingState ? (
                          <div
                            className="flex h-3.5 items-end justify-center gap-[2px]"
                            aria-hidden="true"
                          >
                            {[0.55, 1, 0.72].map((h, b) => (
                              <span
                                key={b}
                                className="animate-voice-bar w-[2.5px] rounded-full bg-[#ff85b3]"
                                style={
                                  {
                                    height: `${Math.round(h * 14)}px`,
                                    '--vb-dur': `${0.45 + b * 0.14}s`,
                                    '--vb-delay': `${b * 0.1}s`,
                                  } as React.CSSProperties
                                }
                              />
                            ))}
                          </div>
                        ) : isActive && playerActivated ? (
                          <Pause className="h-3.5 w-3.5 fill-[#ff9ebb] text-[#ff9ebb]" />
                        ) : (
                          <>
                            <span className="font-retro-mono text-[11px] font-semibold text-white/55 group-hover:hidden">
                              {track.id}
                            </span>
                            <Play className="hidden h-3.5 w-3.5 fill-white text-white group-hover:block" />
                          </>
                        )}
                      </div>

                      {/* Song Title & Artist */}
                      <div className="min-w-0 flex-1">
                        <p
                          className={`truncate text-[13px] font-bold transition-colors sm:text-[13.5px] ${
                            isActive ? 'text-[#ff9ebb]' : 'text-white group-hover:text-[#ffd6e6]'
                          }`}
                        >
                          {track.title}
                        </p>
                        <p className="truncate text-[11px] font-medium text-white/58">
                          {track.artist}
                        </p>
                      </div>

                      {/* Right clean subtle badge (no raw links!) */}
                      <span
                        className={`shrink-0 font-retro-mono text-[10px] font-semibold tracking-wider ${
                          isActive ? 'text-[#ff9ebb]' : 'text-white/40'
                        }`}
                      >
                        {showPlayingState ? '♪' : track.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT PANEL: Embedded Music Banner & Auto-Playing YouTube Player */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative aspect-square w-full max-w-[345px] overflow-hidden rounded-[18px] border-2 border-[#1e0b10]/20 bg-[#12060a] shadow-[0_18px_40px_rgba(32,8,18,0.28)] sm:max-w-[360px]">
                {/* Active song banner preview before first click */}
                {!playerActivated && (
                  <button
                    type="button"
                    onClick={() => playTrackAt(activeIndex)}
                    aria-label={`Phát bài ${currentTrack.title}`}
                    className="group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden text-left"
                  >
                    <img
                      src={getThumbUrl(currentTrack.videoId)}
                      alt={currentTrack.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Soft dark gradient overlays so top title & center Play pop */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/15 to-black/70" />

                    {/* Top song info overlay (matching reference image!) */}
                    <div className="pointer-events-none absolute top-3.5 right-3.5 left-3.5 flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 backdrop-blur-sm">
                        <Music2 className="h-4 w-4 text-white" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-white drop-shadow">
                          {currentTrack.title}
                        </p>
                        <p className="truncate text-[11px] font-medium text-white/80 drop-shadow">
                          {currentTrack.artist}
                        </p>
                      </div>
                    </div>

                    {/* Center big glossy Play button */}
                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/60 bg-white/90 text-[#5d1226] shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </div>

                    {/* Bottom hint pill */}
                    <div className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/25 bg-black/55 px-3.5 py-1 font-retro-mono text-[10px] font-bold text-white/95 backdrop-blur-sm">
                      Bấm để phát nhạc ngay ♪
                    </div>
                  </button>
                )}

                {/* Live YouTube IFrame API Mount (active once clicked!) */}
                {playerActivated && !useFallbackIframe && (
                  <div ref={playerMountRef} className="h-full w-full" />
                )}

                {/* Graceful direct iframe fallback if YT JS API fails/blocked */}
                {playerActivated && useFallbackIframe && (
                  <iframe
                    key={`${currentTrack.videoId}-${iframeKey}`}
                    src={`https://www.youtube.com/embed/${currentTrack.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                    title={currentTrack.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                )}
              </div>

              {/* Tiny cute track caption underneath the right banner */}
              <div className="mt-3 flex max-w-[360px] items-center gap-2 rounded-full border border-[#1e0b10]/15 bg-white/75 px-3.5 py-1 shadow-sm">
                <Disc3
                  className={`h-3.5 w-3.5 shrink-0 text-[#ff4d88] ${
                    isPlaying ? 'animate-spin' : ''
                  }`}
                  style={{ animationDuration: '2.8s' }}
                />
                <span className="truncate font-retro-mono text-[10.5px] font-bold text-[#6e101f]">
                  {isPlaying ? 'Đang phát: ' : 'Sẵn sàng: '}
                  {currentTrack.title}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* VINYL RECORD SPIN-OUT OPENING EFFECT ("click vào đĩa sẽ có một cái hiệu ứng gì đi") */}
      {phase !== 'open' && (
        <div
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-4 ${
            phase === 'fading' ? 'animate-vinyl-fade' : ''
          }`}
          style={{
            background:
              'radial-gradient(ellipse 75% 75% at 50% 48%, #fff7fa 0%, #f7d9eb 48%, #dfceff 100%)',
          }}
        >
          {/* Floating musical notes & hearts */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {[
              { x: -115, y: -110, symbol: '♪', color: '#ff4d88', delay: '0.35s' },
              { x: 120, y: -120, symbol: '♫', color: '#8c52ff', delay: '0.48s' },
              { x: -80, y: -155, symbol: '♫', color: '#ff9f43', delay: '0.62s' },
              { x: 95, y: -165, symbol: '♪', color: '#38b6ff', delay: '0.55s' },
            ].map((n, idx) => (
              <span
                key={idx}
                className="absolute top-1/2 left-1/2 text-3xl font-bold drop-shadow-sm"
                style={
                  {
                    color: n.color,
                    '--nx': `${n.x}px`,
                    '--ny': `${n.y}px`,
                    animation: `musicNoteFloat 1.3s ease-out ${n.delay} forwards`,
                    opacity: 0,
                  } as React.CSSProperties
                }
              >
                {n.symbol}
              </span>
            ))}
          </div>

          {/* Vinyl Sleeve + Sliding Spinning Record + Tonearm */}
          <div className="relative flex h-[210px] w-[265px] items-center justify-center sm:h-[235px] sm:w-[300px]">
            {/* Spinning Black LP Disc sliding out from right of sleeve */}
            <div className="animate-vinyl-slide absolute left-10 flex h-[176px] w-[176px] items-center justify-center rounded-full border-[3px] border-[#1e0b10] bg-[#181014] shadow-[0_14px_30px_rgba(24,8,16,0.35)] sm:h-[198px] sm:w-[198px]">
              {/* Subtle vinyl grooves */}
              <div className="h-[88%] w-[88%] rounded-full border border-white/10" />
              <div className="absolute h-[74%] w-[74%] rounded-full border border-white/10" />
              <div className="absolute h-[60%] w-[60%] rounded-full border border-white/12" />
              <div className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_40deg,transparent_0deg,rgba(255,255,255,0.16)_28deg,transparent_58deg,transparent_200deg,rgba(255,255,255,0.12)_230deg,transparent_260deg)]" />
              {/* Center rose-pink label */}
              <div className="absolute flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-[#1e0b10] bg-gradient-to-br from-[#ff85b3] to-[#ff4d88] shadow-inner sm:h-18 sm:w-18">
                <PixelHeart filled color="#fff5f8" className="h-4.5 w-4.5" />
                <span className="mt-0.5 font-retro-mono text-[7px] font-bold text-white">
                  25/12
                </span>
                <span className="absolute h-2.5 w-2.5 rounded-full border border-[#1e0b10] bg-[#181014]" />
              </div>
            </div>

            {/* Front Burgundy Record Sleeve */}
            <div className="relative z-10 -translate-x-10 flex h-[188px] w-[182px] flex-col items-center justify-between overflow-hidden rounded-[8px] border-[3px] border-[#1e0b10] bg-gradient-to-br from-[#741c2d] to-[#2e0711] p-3 text-center shadow-[0_14px_28px_rgba(40,8,18,0.34)] sm:h-[210px] sm:w-[200px]">
              <PixelStar
                color="#ffe066"
                size={18}
                className="animate-twinkle-star absolute top-2 right-2"
              />
              <div className="mt-2 h-22 w-22 overflow-hidden rounded-[8px] border-2 border-white/25 shadow-md sm:h-25 sm:w-25">
                <img
                  src={minhanhPhoto}
                  alt=""
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <p className="font-retro text-2xl leading-none font-bold text-[#ffd6e6]">
                  Songs for you
                </p>
                <p className="mt-1 font-retro-mono text-[9px] font-bold tracking-wider text-white/75 uppercase">
                  from Đạt • 5 tracks ♪
                </p>
              </div>
            </div>

            {/* Animated Tonearm Needle dropping onto the disc */}
            <svg
              viewBox="0 0 80 120"
              className="animate-vinyl-tonearm pointer-events-none absolute -top-2 -right-3 z-20 h-28 w-20 drop-shadow-md"
              aria-hidden="true"
            >
              <circle cx="66" cy="22" r="10" fill="#f6f1e6" stroke="#1e0b10" strokeWidth="3" />
              <circle cx="66" cy="22" r="4" fill="#ff4d88" />
              <line
                x1="64"
                y1="26"
                x2="34"
                y2="92"
                stroke="#f6f1e6"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1="64"
                y1="26"
                x2="34"
                y2="92"
                stroke="#1e0b10"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <rect
                x="24"
                y="88"
                width="16"
                height="12"
                rx="2"
                transform="rotate(24 32 94)"
                fill="#ff4d88"
                stroke="#1e0b10"
                strokeWidth="2.2"
              />
            </svg>
          </div>

          <p className="mt-8 animate-pulse font-retro-mono text-xs font-bold tracking-wider text-[#6e101f]">
            Đang xoay đĩa nhạc dành riêng cho Minh Anh... ♪
          </p>
        </div>
      )}
    </div>
  );
};
