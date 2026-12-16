import { useState, useEffect } from "react";
import { fetchComments, addComment } from "../api/api";

export default function DetailsModal({ memory, onClose }) {
  const [comments, setComments] = useState([]);
  const [nickname, setNickname] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchComments(memory.id)
      .then((data) => {
        if (active) setComments(data);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [memory.id]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!nickname.trim() || !content.trim()) return;
    setSending(true);
    try {
      const data = await addComment(memory.id, nickname.trim(), content.trim());
      setComments((prev) => [...prev, data]);
      setContent("");
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 backdrop-blur-md px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm max-h-[85vh] overflow-y-auto rounded-3xl border border-white/10 bg-gray-900/95 backdrop-blur-xl p-6 text-white shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
      >
        <div className="mb-3 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_10px_2px_rgba(251,191,36,0.6)]" />
          <h3 className="text-base font-semibold tracking-wide">
            {memory.nickname}
          </h3>
        </div>
        <p className="mb-4 text-sm leading-relaxed text-white/75">
          {memory.content}
        </p>
        {memory.image_url && (
          <img
            src={memory.image_url}
            className="w-full rounded-2xl border border-white/10"
          />
        )}
        <p className="mt-4 text-[10px] tracking-wider text-white/25">
          {new Date(memory.created_at).toLocaleDateString("zh-CN")}
        </p>

        <div className="mt-5 border-t border-white/10 pt-4">
          <h4 className="mb-2 text-xs font-medium text-white/60">
            留言 · {comments.length}
          </h4>

          {loading ? (
            <p className="text-[11px] text-white/35">加载中…</p>
          ) : comments.length === 0 ? (
            <p className="text-[11px] text-white/30">还没有留言，来说一句吧</p>
          ) : (
            <ul className="mb-3 space-y-2 max-h-40 overflow-y-auto pr-1">
              {comments.map((c) => (
                <li key={c.id} className="text-[11px] leading-relaxed">
                  <span className="font-medium text-amber-200/70">
                    {c.nickname}：
                  </span>
                  <span className="text-white/65">{c.content}</span>
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={handleSubmit} className="space-y-2">
            <input
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="你的昵称"
              maxLength={20}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
            <div className="flex gap-2">
              <input
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="写一句留言…"
                maxLength={120}
                className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              />
              <button
                type="submit"
                disabled={sending || !nickname.trim() || !content.trim()}
                className="rounded-lg bg-amber-300/90 px-4 py-1.5 text-xs font-medium text-gray-900 hover:bg-amber-300 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {sending ? "…" : "发送"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
