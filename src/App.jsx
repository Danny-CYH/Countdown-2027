import { useState } from "react";

// Hooks
import { useCountdown } from "./hooks/useCountdown";
import { useBgMusic } from "./hooks/useBgMusic";
import { useMemories } from "./hooks/useMemories";
import { useInfoModal } from "./hooks/useInfoModal";

import StarBackground from "./StarBackground";

// components modal
import MemoryCreateModal from "./components/Modals/MemoryCreateModal";
import MemoryListModal from "./components/Modals/MemoryListModal";
import MemoryDetailModal from "./components/Modals/MemoryDetailModal";
import FeedbackModal from "./components/Modals/FeedbackModal";
import InfoModal from "./components/Modals/InfoModal";

// General component
import Toast from "./components/Toast";
import EndedScene from "./components/EndedScene";

export default function App() {
  const { memories, setMemories } = useMemories();
  const [memoryDetail, setMemoryDetail] = useState(null);
  const [memoryCreate, setMemoryCreate] = useState(false);
  const [memoryList, setMemoryList] = useState(false);
  const [feedback, setFeedback] = useState(false);

  const [toast, setToast] = useState(null);

  // hooks
  const { ended, countdownItems, formatTwoDigits } = useCountdown();
  const { audioRef, playing, toggle, src } = useBgMusic();
  const { info, setInfo } = useInfoModal();

  return (
    <div className="relative md:h-screen overflow-hidden font-sans antialiased">
      {/* background star */}
      <StarBackground
        memories={memories}
        onSelect={setMemoryDetail}
        ended={ended}
      />

      {/* Music controller */}
      <audio ref={audioRef} src={src} loop preload="auto" />

      {/* button info toggle */}
      <button
        onClick={() => setInfo(true)}
        aria-label="使用说明"
        className="fixed top-5 right-18 z-20 grid place-items-center h-10 w-10
             rounded-full border border-white/50 bg-white/5 backdrop-blur-md
             text-white/60 hover:text-white hover:bg-white/10 transition"
      >
        <span className="text-sm font-serif italic">i</span>
      </button>

      {/* button toggling background music */}
      <button
        onClick={toggle}
        onPointerDown={(e) => e.stopPropagation()}
        aria-label={playing ? "暂停背景音乐" : "播放背景音乐"}
        className="fixed top-5 right-5 z-20 grid place-items-center h-10 w-10 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white/70 hover:text-white hover:bg-white/10 transition"
      >
        {playing ? "❚❚" : "♪"}
      </button>

      {/* button viewing the memory list */}
      <button
        onClick={() => setMemoryList(true)}
        className="group fixed top-5 left-5 z-20 flex items-center gap-2 rounded-full
             border border-white/15 bg-white/5 backdrop-blur-md
             px-4 py-2 text-sm text-white/75
             hover:text-white hover:bg-white/10 hover:border-white/25 transition"
      >
        <span className="relative grid place-items-center h-3 w-3">
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(200,220,255,0.5),transparent_70%)] blur-[3px] group-hover:scale-125 transition" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-white/90 shadow-[0_0_8px_2px_rgba(200,220,255,0.6)] animate-twinkle" />
        </span>
        <span>{ended ? "回看 2026 的回忆" : "看看大家的回忆"}</span>
      </button>

      {/* button for feedback modal */}
      <button
        onClick={() => setFeedback(true)}
        className={`group fixed bottom-5 right-5 z-20 flex items-center gap-2 rounded-full
              border px-4 py-2 text-sm font-medium
              hover:-translate-y-0.5 active:translate-y-0
              transition-all duration-300
              ${
                ended
                  ? "border-amber-200/25 bg-[radial-gradient(circle_at_30%_30%,#3a2a12,#1a1206)] text-amber-50/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_16px_rgba(251,191,36,0.18)] hover:text-amber-50 hover:border-amber-200/45 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_26px_rgba(251,191,36,0.35)]"
                  : "border-white/10 bg-[radial-gradient(circle_at_30%_30%,#141a26,#090a0f)] text-white/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_16px_rgba(120,160,255,0.1)] hover:text-white hover:border-white/25 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_24px_rgba(160,190,255,0.28)]"
              }`}
      >
        <span className="relative grid place-items-center h-3 w-3">
          <span
            className={`absolute inset-0 rounded-full blur-[2px] group-hover:scale-125 transition
                  ${
                    ended
                      ? "bg-[radial-gradient(circle,rgba(255,220,150,0.45),transparent_70%)]"
                      : "bg-[radial-gradient(circle,rgba(200,220,255,0.35),transparent_70%)]"
                  }`}
          />
          <span
            className={`relative h-1 w-1 rounded-full
                  ${
                    ended
                      ? "bg-amber-100/80 shadow-[0_0_6px_2px_rgba(255,220,150,0.5)]"
                      : "bg-white/70 shadow-[0_0_6px_2px_rgba(200,220,255,0.5)]"
                  }`}
          />
        </span>
        <span className="tracking-wide">反馈</span>
      </button>

      {/* if countdown is not ended */}
      {!ended && (
        <div className="relative z-10 flex flex-col items-center pt-20 sm:pt-24 px-5 text-center pointer-events-none">
          <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight bg-linear-to-b from-white via-white/90 to-white/50 bg-clip-text text-transparent">
            2026 回忆星空
          </h1>
          <p className="mt-3 max-w-md text-sm sm:text-base leading-relaxed text-white/45">
            把今年最想记住的事幻化成星空里的一颗星
          </p>

          <div className="mt-10 w-full max-w-md">
            <p className="mb-3 text-xl font-medium tracking-[0.3em] text-amber-200/60 uppercase">
              距离 2027 年还有
            </p>
            <div className="grid grid-cols-4 gap-2 sm:gap-3 mt-10 pb-7">
              {countdownItems.map(({ value, unit, twoDigits }) => (
                <div
                  key={unit}
                  className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/4 backdrop-blur-md px-2 py-3 sm:py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                >
                  <span className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-white/90 leading-none">
                    {twoDigits ? formatTwoDigits(value) : value}
                  </span>
                  <span className="mt-2 text-[10px] sm:text-xs text-white/35 tracking-wider">
                    {unit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* after the countdown ended */}
      {ended && <EndedScene onReading={() => setMemoryList(true)} />}

      {/* maintain the button text if countdown is not ended */}
      {!ended && (
        <button
          onClick={() => setMemoryCreate(true)}
          className="group fixed left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-[radial-gradient(circle_at_30%_30%,#1b2735,#090a0f)] px-7 py-3 text-sm sm:text-base font-medium text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_24px_rgba(120,160,255,0.18)] hover:text-white hover:border-white/30 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_36px_rgba(160,190,255,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
        >
          <span className="relative grid place-items-center h-3 w-3">
            <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(200,220,255,0.5),transparent_70%)] blur-[3px] group-hover:scale-125 transition" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-white/90 shadow-[0_0_8px_2px_rgba(200,220,255,0.6)] animate-twinkle" />
          </span>
          <span className="tracking-wide">写下你的的回忆</span>
        </button>
      )}

      {memoryCreate && (
        <MemoryCreateModal
          onClose={() => setMemoryCreate(false)}
          onToast={setToast}
          onSubmitted={(m) => {
            setMemories((prev) =>
              prev.some((x) => x.id === m.id) ? prev : [...prev, m],
            );
            setMemoryCreate(false);
          }}
          onViewMemory={(m) => setMemoryDetail(m)}
          onFeedback={() => setFeedback(true)}
        />
      )}

      {/* Display the memory list modal */}
      {memoryList && (
        <MemoryListModal
          onClose={() => setMemoryList(false)}
          onSelect={setMemoryDetail}
          onLikesChange={(id, likes) =>
            setMemories((prev) =>
              prev.map((m) => (m.id === id ? { ...m, likes } : m)),
            )
          }
        />
      )}

      {/* Display modal feedback */}
      {feedback && (
        <FeedbackModal onClose={() => setFeedback(false)} onToast={setToast} />
      )}

      {/* Display info modal */}
      {info && <InfoModal onClose={() => setInfo(false)} />}

      {/* Display the selected memory details */}
      {memoryDetail && (
        <MemoryDetailModal
          memory={memoryDetail}
          onClose={() => setMemoryDetail(null)}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          actionLabel={toast.actionLabel}
          onAction={toast.onAction}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
