import { useEffect, useRef } from "react";

export default function Toast({
  message,
  type = "info",
  onClose,
  duration = 5000,
}) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    const id = setTimeout(() => onCloseRef.current?.(), duration);
    return () => clearTimeout(id);
  }, [duration]);
  const color =
    type === "success"
      ? "from-amber-200 via-amber-300/60"
      : type === "error"
        ? "from-rose-300 via-rose-400/50"
        : "from-white via-white/60";

  return (
    <div
      className="fixed top-16 right-6 z-100 pointer-events-none
                 flex flex-col items-end gap-2"
    >
      {/* 流星本体 */}
      <div className="relative h-6 w-40 overflow-hidden">
        <span
          className={`meteor-toast absolute right-0 top-1/2 -translate-y-1/2
                      h-0.5 w-full rounded-full
                      bg-linear-to-l ${color} to-transparent`}
        />
        <span
          className="absolute right-0 top-1/2 -translate-y-1/2
                     h-1.5 w-1.5 rounded-full bg-white
                     shadow-[0_0_12px_4px_rgba(255,255,255,0.8)]"
        />
      </div>

      {/* 文案 */}
      <div
        className="pointer-events-auto max-w-xs rounded-2xl border border-white/10
                   bg-gray-900/90 backdrop-blur-xl px-4 py-2.5
                   text-xs leading-relaxed text-white/80
                   shadow-[0_12px_40px_rgba(0,0,0,0.6)]
                   animate-toast-in"
      >
        {message}
      </div>
    </div>
  );
}
