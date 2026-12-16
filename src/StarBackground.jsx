const STARS = Array.from({ length: 120 }, () => ({
  left: Math.random() * 100,
  top: Math.random() * 100,
  size: Math.random() * 2 + 1,
  delay: Math.random() * 4,
}));

const METEORS = Array.from({ length: 6 }, (_, i) => ({
  left: 10 + Math.random() * 80,
  top: Math.random() * 40,
  delay: i * 3 + Math.random() * 2,
  duration: 2.5 + Math.random() * 1.5,
}));

export default function StarBackground({ memories = [], onSelect }) {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[radial-gradient(ellipse_at_bottom,#1b2735_0%,#090a0f_100%)]">
      {STARS.map((s, i) => {
        const memory = i < memories.length ? memories[i] : null;
        return (
          <div
            key={i}
            className="absolute flex items-center gap-1"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
            }}
          >
            <button
              type="button"
              disabled={!memory}
              onClick={(e) => {
                e.stopPropagation();
                if (memory) onSelect(memory);
              }}
              className={`grid place-items-center p-2 -m-2 border-none bg-transparent
             ${memory ? "cursor-pointer" : "cursor-default"}`}
            >
              <span
                className="rounded-full bg-white animate-twinkle block"
                style={{
                  width: s.size,
                  height: s.size,
                  animationDelay: `${s.delay}s`,
                }}
              />
            </button>
            {memory && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(memory);
                }}
                className="whitespace-nowrap text-[9px] leading-none text-white/50
                           animate-twinkle border-none bg-transparent p-0
                           cursor-pointer hover:text-white/90 transition-colors"
                style={{ animationDelay: `${s.delay}s` }}
              >
                {memory.nickname}
              </button>
            )}
          </div>
        );
      })}

      {METEORS.map((m, i) => (
        <span
          key={i}
          className="meteor absolute h-[2px] w-[100px] rounded-full
                     bg-gradient-to-r from-white via-white/60 to-transparent
                     opacity-0 pointer-events-none"
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            animationDelay: `${m.delay}s`,
            animationDuration: `${m.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
