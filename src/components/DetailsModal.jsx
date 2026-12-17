import { useState, useEffect, useRef, useCallback } from "react";
import { fetchComments, addComment } from "../api/api";

const COMMENT_PAGE_SIZE = 10;

export default function DetailsModal({ memory, onClose }) {
  const [comments, setComments] = useState([]);
  const [commentTotal, setCommentTotal] = useState(0);
  const [, setCommentPage] = useState(0);
  const [loadingComments, setLoadingComments] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [nickname, setNickname] = useState("");
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);
  const sentinelRef = useRef(null);
  const pageRef = useRef(0);

  const loadComments = useCallback(
    async (pageToLoad) => {
      setLoadingComments(true);
      try {
        const { data, count } = await fetchComments(memory.id, {
          page: pageToLoad,
          pageSize: COMMENT_PAGE_SIZE,
        });
        setComments((prev) => (pageToLoad === 0 ? data : [...prev, ...data]));
        setCommentTotal(count);
        setHasMore((pageToLoad + 1) * COMMENT_PAGE_SIZE < count);
        pageRef.current = pageToLoad;
        setCommentPage(pageToLoad);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingComments(false);
      }
    },
    [memory.id],
  );

  useEffect(() => {
    setComments([]);
    setCommentPage(0);
    setHasMore(true);
    pageRef.current = 0;
    loadComments(0);
  }, [loadComments]);

  useEffect(() => {
    if (!sentinelRef.current || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loadingComments && hasMore) {
          loadComments(pageRef.current + 1);
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [loadingComments, hasMore, loadComments]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!nickname.trim() || !content.trim()) return;
    setSending(true);
    try {
      await addComment(memory.id, nickname.trim(), content.trim());
      setContent("");
      setComments([]);
      pageRef.current = 0;
      setCommentPage(0);
      setHasMore(true);
      await loadComments(0);
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-40 flex items-center justify-center
                 bg-black/75 backdrop-blur-md px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl h-[85vh] flex flex-col
                   rounded-3xl border border-white/10 bg-gray-900/95
                   backdrop-blur-xl text-white
                   shadow-[0_20px_60px_rgba(0,0,0,0.7)] overflow-hidden"
      >
        {/* 顶部栏 */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full bg-amber-300
                               shadow-[0_0_8px_2px_rgba(251,191,36,0.6)]"
              />
              <p className="text-base font-semibold truncate">
                {memory.nickname}
              </p>
            </div>
            <p className="mt-1 text-[11px] text-white/35">
              {new Date(memory.created_at).toLocaleString("zh-CN", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="关闭"
            className="grid place-items-center h-9 w-9 rounded-full
                       text-white/40 hover:text-white hover:bg-white/10 transition"
          >
            ✕
          </button>
        </div>

        {/* 左右分栏 */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* 左侧：正文 + 图片 + 装饰填充 */}
          <div
            className="flex-1 min-w-0 overflow-y-auto px-6 py-5
                       border-b md:border-b-0 md:border-r border-white/10
                       bg-[radial-gradient(ellipse_at_top_left,rgba(120,160,255,0.06),transparent_60%)]"
          >
            {memory.image_url && (
              <img
                src={memory.image_url}
                className="w-full h-48 rounded-2xl border border-white/10 object-cover"
              />
            )}

            <p className="text-base leading-relaxed text-white/85 whitespace-pre-wrap pt-5">
              {memory.content}
            </p>

            {/* 内容少时的装饰填充 */}
            <div
              className="mt-8 rounded-2xl border border-white/5
                            bg-[radial-gradient(circle_at_50%_0%,rgba(251,191,36,0.06),transparent_70%)]
                            p-6 text-center"
            >
              <div
                className="mx-auto mb-3 grid place-items-center h-10 w-10 rounded-full
                              bg-white/4 border border-white/10"
              >
                <span className="text-amber-300/80">✦</span>
              </div>
              <p className="text-xs text-white/35 leading-relaxed">
                一条回忆，一颗星。
                <br />
                它可能很短，但值得被记住。
              </p>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-white/15">
              <span className="h-px w-8 bg-white/10" />
              <span className="text-[10px] tracking-[0.3em]">MEMORY SKY</span>
              <span className="h-px w-8 bg-white/10" />
            </div>
          </div>

          {/* 右侧：留言区，滚动加载 */}
          <div className="w-full md:w-100 shrink-0 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <h4 className="mb-3 text-xs font-medium text-white/50">
                留言 · {commentTotal}
              </h4>

              {comments.length === 0 && loadingComments ? (
                <p className="text-xs text-white/35">加载中…</p>
              ) : comments.length === 0 ? (
                <p className="text-xs text-white/30">还没有留言，来说一句吧</p>
              ) : (
                <ul className="space-y-4">
                  {comments.map((c) => (
                    <li key={c.id} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full
                                       bg-amber-200/60 shadow-[0_0_6px_2px_rgba(251,191,36,0.4)]"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-semibold text-amber-200/80">
                            {c.nickname}
                          </span>
                          <span className="text-[10px] text-white/25">
                            {new Date(c.created_at).toLocaleString("zh-CN", {
                              month: "2-digit",
                              day: "2-digit",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                          <p className="mt-0.5 ml-5 text-xs leading-relaxed text-white/65 whitespace-pre-wrap">
                            {c.content}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div ref={sentinelRef} className="h-4" />
              {loadingComments && comments.length > 0 && (
                <p className="text-center text-[10px] text-white/30 py-2">
                  加载更多留言…
                </p>
              )}
              {!hasMore && comments.length > 0 && (
                <p className="text-center text-[10px] text-white/20 py-2">
                  没有更多留言了
                </p>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="border-t border-white/10 px-4 py-3 space-y-2"
            >
              <input
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="你的昵称"
                maxLength={20}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-1.5
                           text-xs text-white placeholder-white/30
                           focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              />
              <div className="flex gap-2">
                <input
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="写一句留言…"
                  maxLength={120}
                  className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5
                             text-xs text-white placeholder-white/30
                             focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                />
                <button
                  type="submit"
                  disabled={sending || !nickname.trim() || !content.trim()}
                  className="rounded-lg bg-amber-300/90 px-4 py-1.5 text-xs font-medium
                             text-gray-900 hover:bg-amber-300 transition
                             disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {sending ? "…" : "发送"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
