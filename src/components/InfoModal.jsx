export default function InfoModal({ onClose }) {
  const items = [
    {
      title: "留下一颗星",
      desc: "写下这一年里最想留住的瞬间，也可以附上一张照片。",
    },
    {
      title: "阅读回忆",
      desc: "看看别人留下的回忆，搜索、随机抽一条，给喜欢的回忆点赞。",
    },
    {
      title: "留言",
      desc: "点开任意一条回忆，在回忆里点赞或留言，祝福他人。",
    },
    {
      title: "背景音乐",
      desc: "右上角可以随时播放或暂停音乐。(默认自动播放)",
    },
  ];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center
                 bg-black/70 backdrop-blur-md px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl border border-white/10
                   bg-gray-900/95 backdrop-blur-xl p-6 sm:p-7 text-white
                   shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
      >
        <button
          onClick={onClose}
          aria-label="关闭"
          className="absolute top-4 right-4 grid place-items-center
                     h-8 w-8 rounded-full text-white/40
                     hover:text-white hover:bg-white/10 transition"
        >
          ✕
        </button>

        <div className="mb-5 flex items-center gap-2">
          <h2 className="text-lg text-amber-300 font-semibold tracking-tight">
            欢迎来到 2026 记忆星空
          </h2>
        </div>

        <p className="pb-4 text-md leading-relaxed text-amber-100">
          这是属于 2026 年的一片星空，你可以：
        </p>

        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.title} className="flex items-start gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300/70" />
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm leading-relaxed text-white/75">
                  <span className="font-semibold text-white/90">
                    {item.title}
                  </span>
                  <span className="text-white/40"> · </span>
                  {item.desc}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="pt-6 text-sm leading-relaxed text-amber-100">
          距离 2027 年还有最后几天。把值得记住的留在这里，等跨年那一刻再回来看。
        </p>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-full border border-white/15
                     bg-[radial-gradient(circle_at_30%_30%,#1b2735,#090a0f)]
                     px-4 py-2.5 text-sm font-medium text-white/85
                     shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]
                     hover:border-white/30 hover:text-white transition"
        >
          开始探索
        </button>
      </div>
    </div>
  );
}
