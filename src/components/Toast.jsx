import { useEffect, useRef } from "react";

export default function Toast({
  message,
  onClose,
  duration = 5000,
}) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    const id = setTimeout(() => onCloseRef.current?.(), duration);
    return () => clearTimeout(id);
  }, [duration]);

  return (
    <div
      className="fixed top-25 right-6 z-100 pointer-events-none
                 flex flex-col items-end gap-2"
    >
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
