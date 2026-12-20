export default function EndedScene({ onReading }) {
  return (
    <>
      {/* 标题区 */}
      <div className="relative z-10 flex flex-col items-center pt-20 sm:pt-24 px-5 text-center pointer-events-none">
        <p className="ended-up text-[11px] sm:text-xs font-medium tracking-[0.4em] text-amber-200/70 uppercase">
          Happy New Year · 2027
        </p>
        <h1 className="ended-up-delay-1 mt-4 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight bg-linear-to-b from-amber-50 via-amber-100/90 to-amber-300/60 bg-clip-text text-transparent">
          2027 新的开始
        </h1>
        <p className="ended-up-delay-2 mt-4 max-w-md text-sm sm:text-base leading-relaxed text-white/50">
          这一年，谢谢你来过
        </p>

        <div className="ended-up-delay-3 mt-8 flex items-center gap-3 text-amber-200/40">
          <span className="h-px w-12 bg-linear-to-r from-transparent to-amber-200/40" />
          <span className="text-md tracking-[0.3em] uppercase">
            Memory Sky
          </span>
          <span className="h-px w-12 bg-linear-to-l from-transparent to-amber-200/40" />
        </div>

        <p className="ended-up-delay-4 mt-6 pb-7 pt-2 max-w-sm text-md leading-relaxed text-white/35">
          所有回忆都留在了这片星空里。
          <br />
          愿你带着它们，走进新的一年。
        </p>
      </div>

      {/* 底部按钮 */}
      <div className="ended-down fixed left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
        <button
          onClick={onReading}
          className="group flex items-center gap-2 rounded-full
                     border border-amber-200/30
                     bg-[radial-gradient(circle_at_30%_30%,#3a2a12,#1a1206)]
                     px-6 py-3 text-sm sm:text-base font-medium text-amber-50/90
                     shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_28px_rgba(251,191,36,0.25)]
                     hover:border-amber-200/50 hover:text-amber-50
                     hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_0_40px_rgba(251,191,36,0.45)]
                     hover:-translate-y-0.5 active:translate-y-0
                     transition-all duration-300"
        >
          <span className="relative grid place-items-center h-3 w-3">
            <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,220,150,0.6),transparent_70%)] blur-[3px] group-hover:scale-125 transition" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-amber-100 shadow-[0_0_8px_2px_rgba(255,220,150,0.7)]" />
          </span>
          <span className="tracking-wide">看看这一年的回忆</span>
        </button>
      </div>
    </>
  );
}
