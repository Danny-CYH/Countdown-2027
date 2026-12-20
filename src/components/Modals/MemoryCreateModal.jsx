import { useState } from "react";
import { createMemory, uploadMemoryImage } from "../../api/api";

export default function MemoryCreateModal({
  onClose,
  onToast,
  onSubmitted,
  onViewMemory,
  onFeedback,
}) {
  const [nickname, setNickname] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // async func for submit memory
  async function handleSubmit(e) {
    e.preventDefault();

    // if no data is being input, alert user
    if (!nickname || !content) return;
    setLoading(true);

    try {
      // check if the user upload the image
      let image_url = null;
      if (file) image_url = await uploadMemoryImage(file);

      // waiting the API rersponse after submitting the data
      const data = await createMemory({ nickname, content, image_url });
      onSubmitted(data);

      // display toast to alert user
      onToast?.({
        message: "提交成功！",
        actionLabel: "看看我的星星",
        onAction: () => onViewMemory?.(data),
      });

      // reset the data to null after submit
      setNickname("");
      setContent("");
      setFile(null);
    } catch (err) {
      onToast?.({
        message: err.message || "提交失败",
        onAction: () => onFeedback(),
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className="relative w-full max-w-sm rounded-3xl border border-white/10 bg-gray-900/90 backdrop-blur-xl p-6 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
        <button
          onClick={onClose}
          aria-label="关闭"
          className="group absolute top-4 right-4 grid place-items-center h-9 w-9 rounded-full border border-white/10 bg-[radial-gradient(circle_at_30%_30%,#1b2735,#090a0f)] text-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_18px_rgba(120,160,255,0.12)] hover:text-white hover:border-white/25 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_26px_rgba(160,190,255,0.35)] transition-all duration-300"
        >
          <span className="relative grid place-items-center">
            <span className="absolute h-3.5 w-3.5 rounded-full bg-[radial-gradient(circle,rgba(200,220,255,0.35),transparent_70%)] blur-[3px] group-hover:scale-125 transition" />
            <span className="relative text-[13px] leading-none group-hover:rotate-90 transition-transform duration-300">
              ✕
            </span>
          </span>
        </button>
        <h2 className="mb-1 text-xl font-semibold text-white">
          写下 2026 的回忆
        </h2>
        <p className="mb-5 text-sm text-white/40">它会变成星空里的一颗星</p>

        <form onSubmit={handleSubmit} className="w-full space-y-4 mt-5">
          <input
            placeholder="昵称"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            maxLength={20}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
          />
          <textarea
            placeholder="2026 年最想留住的瞬间 (700 字内）"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength={1000}
            rows={5}
            className="w-full min-h-60 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white placeholder-white/40 resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/50"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full text-sm text-white/60 file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-white file:cursor-pointer"
          />
          <button
            type="submit"
            disabled={loading}
            className="group w-full flex items-center justify-center gap-2 rounded-full border border-white/15 bg-[radial-gradient(circle_at_30%_30%,#1b2735,#090a0f)] px-4 py-2.5 text-sm font-medium text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_24px_rgba(120,160,255,0.18)] hover:text-white hover:border-white/30 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_36px_rgba(160,190,255,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            <span className="relative grid place-items-center h-3 w-3">
              <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(200,220,255,0.5),transparent_70%)] blur-[3px] group-hover:scale-125 transition" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-white/90 shadow-[0_0_8px_2px_rgba(200,220,255,0.6)] animate-twinkle" />
            </span>
            <span className="tracking-wide">
              {loading ? "提交中…" : "提交回忆"}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
