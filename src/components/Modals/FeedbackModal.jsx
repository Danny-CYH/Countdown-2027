import { useState } from "react";
import { submitFeedback } from "../../api/api";

export default function FeedbackModal({ onClose, onToast }) {
  const [nickname, setNickname] = useState("");
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!content.trim()) return;
    setSending(true);
    try {
      await submitFeedback({
        nickname: nickname.trim(),
        content: content.trim(),
      });
      onToast?.({ message: "感谢你的反馈", type: "success" });
      onClose();
    } catch (err) {
      console.error(err);
      onToast?.({ message: err.message || "提交失败", type: "error" });
    } finally {
      setSending(false);
    }
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-20 flex items-center justify-center
                 bg-black/60 backdrop-blur-sm px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm rounded-3xl border border-white/10
                   bg-gray-900/90 backdrop-blur-xl p-6 sm:p-7
                   shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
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
        <h2 className="mb-1 text-xl font-semibold text-white">反馈</h2>
        <p className="mb-5 text-sm text-white/40">
          有什么想说的，或者发现什么问题
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <input
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="昵称"
            maxLength={20}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2
                       text-white placeholder-white/40
                       focus:outline-none focus:ring-2 focus:ring-amber-400/50"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="写下你的反馈…"
            maxLength={700}
            className="w-full min-h-48 rounded-lg border border-white/10 bg-white/5 px-3 py-2
                       text-white placeholder-white/40 resize-none
                       focus:outline-none focus:ring-2 focus:ring-amber-400/50"
          />
          <button
            type="submit"
            disabled={sending || !content.trim()}
            className="w-full rounded-full border border-white/15
                       bg-[radial-gradient(circle_at_30%_30%,#1b2735,#090a0f)]
                       px-4 py-2.5 text-sm font-medium text-white/85
                       shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]
                       hover:border-white/30 transition
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sending ? "发送中…" : "发送反馈"}
          </button>
        </form>
      </div>
    </div>
  );
}
