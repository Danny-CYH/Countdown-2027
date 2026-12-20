import { useEffect, useRef } from "react";

export default function Toast({
  message,
  actionLabel,
  onAction,
  onClose,
  duration = 8000,
}) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    const timerId = setTimeout(() => onCloseRef.current?.(), duration);
    return () => clearTimeout(timerId);
  }, [duration]);

  return (
    <div
      className="fixed z-100 pointer-events-none
                 bottom-6 left-1/2 -translate-x-1/2
                 sm:bottom-auto sm:left-auto sm:top-25 sm:right-6 sm:translate-x-0
                 flex flex-col items-center sm:items-end gap-2"
    >
      <div
        className="pointer-events-auto max-w-[90vw] sm:max-w-xs rounded-2xl
                   border border-white/10 bg-gray-900/90 backdrop-blur-xl
                   px-4 py-2.5 text-xs leading-relaxed text-white/80
                   shadow-[0_12px_40px_rgba(0,0,0,0.6)]
                   animate-toast-in"
      >
        <div className="flex items-center gap-2">
          <span>{message}</span>
          {actionLabel && onAction && (
            <button
              onClick={() => {
                onAction();
                onClose?.();
              }}
              className="shrink-0 text-amber-200 font-medium underline
                         underline-offset-2 decoration-amber-200/60
                         hover:text-amber-100 hover:decoration-amber-100
                         transition"
            >
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}