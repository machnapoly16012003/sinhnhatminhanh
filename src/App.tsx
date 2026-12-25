import { useCallback, useEffect, useState } from 'react';
import { BirthdayScene } from './birthday/BirthdayScene';
import { ChristmasTreePage } from './birthday/ChristmasTreePage';
import { DatVoicePage } from './birthday/DatVoicePage';
import { EnvelopeLogin } from './birthday/EnvelopeLogin';
import { GiftOptions } from './birthday/GiftOptions';
import { LetterWishesPage } from './birthday/LetterWishesPage';
import { MusicPlaylistPage } from './birthday/MusicPlaylistPage';
import { MysteryGiftPage } from './birthday/MysteryGiftPage';
import { RetroDialogs } from './birthday/RetroDialogs';
import { VoiceOfDatPage } from './birthday/VoiceOfDatPage';
import { soundBox } from './birthday/musicBox';

type Stage = 'envelope' | 'dialogs' | 'birthday' | 'options' | 'music' | 'voice' | 'tamsu' | 'letter' | 'tree' | 'mystery';

const STAGE_ORDER: Array<{ id: Stage; label: string }> = [
  { id: 'envelope', label: '1. Thư mật' },
  { id: 'dialogs', label: '2. Lời chúc' },
  { id: 'birthday', label: '3. Happy Birthday' },
  { id: 'options', label: '4. 6 Món quà' },
  { id: 'mystery', label: '5. Hộp bí ẩn' },
];

export function App() {
  const [stage, setStage] = useState<Stage>('envelope');
  const [showEnvelopeOverlay, setShowEnvelopeOverlay] = useState(true);
  const [musicOn, setMusicOn] = useState(false);
  const [mysteryRevealed, setMysteryRevealed] = useState(false);

  useEffect(() => {
    return () => {
      soundBox.stopMusic();
    };
  }, []);

  const handleToggleMusic = useCallback(() => {
    const next = soundBox.toggleMusic();
    setMusicOn(next);
  }, []);

  // Keep EnvelopeLogin mounted over Stage 2 until full-screen floral burst clears
  const handleUnlockStart = useCallback(() => {
    setStage('dialogs');
  }, []);

  const handleUnlockComplete = useCallback(() => {
    setShowEnvelopeOverlay(false);
  }, []);

  const handleJumpStage = useCallback((target: Stage) => {
    soundBox.click();
    if (target !== 'mystery') {
      setMysteryRevealed(false);
    }
    if (target === 'envelope') {
      setShowEnvelopeOverlay(true);
      setStage('envelope');
    } else {
      setShowEnvelopeOverlay(false);
      setStage(target);
    }
  }, []);

  const inDarkBouquet = stage === 'mystery' && mysteryRevealed;

  return (
    <main className="relative h-screen w-screen overflow-hidden">
      {/* Main Active Stage underneath */}
      {stage === 'dialogs' && (
        <RetroDialogs onLoadComplete={() => setStage('birthday')} />
      )}

      {stage === 'birthday' && (
        <BirthdayScene onNext={() => setStage('options')} />
      )}

      {stage === 'options' && (
        <GiftOptions
          onOpenMystery={() => setStage('mystery')}
          onOpenCamera={() => setStage('voice')}
          onOpenVoiceNote={() => setStage('tamsu')}
          onOpenLetter={() => setStage('letter')}
          onOpenMusic={() => setStage('music')}
          onOpenTree={() => setStage('tree')}
        />
      )}

      {stage === 'music' && (
        <MusicPlaylistPage
          onBack={() => setStage('options')}
          onStartMedia={() => {
            soundBox.stopMusic();
            setMusicOn(false);
          }}
        />
      )}

      {stage === 'voice' && (
        <DatVoicePage
          onBack={() => setStage('options')}
          onStartVoice={() => {
            soundBox.stopMusic();
            setMusicOn(false);
          }}
        />
      )}

      {stage === 'tamsu' && (
        <VoiceOfDatPage
          onBack={() => setStage('options')}
          onStartVoice={() => {
            soundBox.stopMusic();
            setMusicOn(false);
          }}
        />
      )}

      {stage === 'letter' && (
        <LetterWishesPage
          onBack={() => setStage('options')}
          onStartMedia={() => {
            soundBox.stopMusic();
            setMusicOn(false);
          }}
        />
      )}

      {stage === 'tree' && (
        <ChristmasTreePage
          onBack={() => setStage('options')}
          onEnter={() => {
            soundBox.stopMusic();
            setMusicOn(false);
          }}
        />
      )}

      {stage === 'mystery' && (
        <MysteryGiftPage
          onBack={() => {
            setMysteryRevealed(false);
            setStage('options');
          }}
          onRevealChange={setMysteryRevealed}
        />
      )}

      {/* Stage 1 Envelope Login + Full-Screen Flower Burst Curtain */}
      {showEnvelopeOverlay && (
        <EnvelopeLogin
          onUnlockStart={handleUnlockStart}
          onUnlockComplete={handleUnlockComplete}
        />
      )}

      {/* Subtle Floating Top-Left Stage Navigator (only after unlock so login stays pure!) */}
      {stage !== 'envelope' &&
        !showEnvelopeOverlay &&
        !inDarkBouquet &&
        stage !== 'music' &&
        stage !== 'voice' &&
        stage !== 'tamsu' &&
        stage !== 'letter' &&
        stage !== 'tree' && (
        <nav
          aria-label="Chuyển màn"
          className="fixed top-3.5 left-3.5 z-40 flex items-center gap-1.5 rounded-full border-2 border-[#1e0b10]/85 bg-white/85 px-2.5 py-1.5 shadow-[0_3px_0_rgba(30,11,16,0.2)] backdrop-blur-sm"
        >
          {STAGE_ORDER.map((item, idx) => {
            const active = stage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={item.label}
                aria-label={item.label}
                onClick={() => handleJumpStage(item.id)}
                className="flex h-6 min-w-6 cursor-pointer items-center justify-center rounded-full border border-[#1e0b10]/70 px-1.5 font-retro-mono text-[10px] font-bold transition-all hover:-translate-y-0.5"
                style={{
                  backgroundColor: active ? '#ff5c93' : '#fff5f8',
                  color: active ? '#ffffff' : '#5d2038',
                }}
              >
                {idx + 1}
              </button>
            );
          })}
        </nav>
      )}

      {/* Subtle Music Box Toggle (Top-Right) */}
      {stage !== 'tree' && (
      <button
        type="button"
        onClick={handleToggleMusic}
        aria-label={musicOn ? 'Tắt nhạc hộp nhạc' : 'Bật nhạc sinh nhật'}
        title={musicOn ? 'Tắt nhạc' : 'Bật nhạc sinh nhật 🎵'}
        className={
          inDarkBouquet
            ? 'fixed top-3.5 right-3.5 z-40 flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 font-retro-mono text-[11px] font-semibold text-white/90 backdrop-blur-md transition hover:bg-white/15 active:scale-95'
            : 'retro-btn fixed top-3.5 right-3.5 z-40 flex cursor-pointer items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 font-retro-mono text-[11px] font-bold text-[#5d2038] backdrop-blur-sm hover:bg-[#ffe8f1]'
        }
      >
        <span className={musicOn ? 'animate-bounce' : ''}>{musicOn ? '🎵' : '🔇'}</span>
        <span className="hidden sm:inline">{musicOn ? 'Nhạc: Bật' : 'Nhạc: Tắt'}</span>
      </button>
      )}
    </main>
  );
}

export default App;
