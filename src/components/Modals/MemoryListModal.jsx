import { useState, useEffect, useRef, useCallback } from "react";
import {
  fetchMemories,
  fetchRandomMemory,
  updateMemoryLikes,
} from "../../api/api";

const PAGE_SIZE = 10;

export default function MemoryListModal({ onClose, onSelect, onLikesChange }) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [randomLoading, setRandomLoading] = useState(false);
  const sentinelRef = useRef(null);
  const pageRef = useRef(0);

  const [liked, setLiked] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("liked_memories") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("liked_memories", JSON.stringify(liked));
  }, [liked]);

  const loadPage = useCallback(async (pageToLoad, searchTerm) => {
    setLoading(true);
    try {
      const { data, count } = await fetchMemories({
        page: pageToLoad,
        pageSize: PAGE_SIZE,
        search: searchTerm,
      });
      setTotal(count);
      setItems((prev) => (pageToLoad === 0 ? data : [...prev, ...data]));
      setHasMore((pageToLoad + 1) * PAGE_SIZE < count);
      pageRef.current = pageToLoad;
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    pageRef.current = 0;
    setItems([]);
    setHasMore(true);
    loadPage(0, search);
  }, [search, loadPage]);

  useEffect(() => {
    if (!sentinelRef.current || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && hasMore) {
          const next = pageRef.current + 1;
          loadPage(next, search);
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [loading, hasMore, search, loadPage]);

  async function toggleLike(e, m) {
    e.stopPropagation();
    const isLiked = liked.includes(m.id);
    const next = isLiked ? liked.filter((id) => id !== m.id) : [...liked, m.id];
    setLiked(next);
    const newLikes = Math.max(0, (m.likes || 0) + (isLiked ? -1 : 1));
    onLikesChange(m.id, newLikes);
    setItems((prev) =>
      prev.map((x) => (x.id === m.id ? { ...x, likes: newLikes } : x)),
    );
    try {
      await updateMemoryLikes(m.id, newLikes);
    } catch (err) {
      console.error(err);
      onLikesChange(m.id, m.likes || 0);
      setItems((prev) =>
        prev.map((x) => (x.id === m.id ? { ...x, likes: m.likes || 0 } : x)),
      );
    }
  }

  async function handleRandom(e) {
    e.stopPropagation();
    if (randomLoading) return;
    setRandomLoading(true);
    try {
      const m = await fetchRandomMemory();
      if (m) onSelect(m);
    } catch (err) {
      console.error(err);
    } finally {
      setRandomLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-30 overflow-y-auto bg-[#090a0f]/95 backdrop-blur-md">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:py-14">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              2026 回顾回忆
            </h2>
            <span className="hidden sm:inline text-sm text-white/45">
              ({total} 条回忆)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleRandom}
              disabled={randomLoading}
              className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white/80
             hover:text-white hover:bg-white/15 hover:border-white/30 transition
             disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="text-[11px]">{randomLoading ? "…" : "✦"}</span>
              <span>{randomLoading ? "抽取中" : "随机看一条"}</span>
            </button>
            <button
              onClick={onClose}
              aria-label="关闭"
              className="grid place-items-center h-10 w-10 shrink-0 rounded-full border border-white/10 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition"
            >
              ✕
            </button>
          </div>
        </div>

        <div
          className="sticky top-0 z-10 -mx-5 px-5 py-3 mb-4
                bg-[#090a0f]/85 backdrop-blur-md
                border-b border-white/5"
        >
          <div className="flex flex-col gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索昵称或内容…"
              className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/35 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
            <span className="sm:hidden text-sm text-white/40 text-start pl-1 pt-1">
              共 {total} 条回忆
            </span>
          </div>
        </div>

        {items.length === 0 && !loading ? (
          <p className="text-center text-white/40 py-20">
            {total === 0 && !search.trim()
              ? "还没有回忆，去留下第一颗星吧"
              : "没有找到匹配的回忆"}
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((m) => {
              const isLiked = liked.includes(m.id);
              return (
                <div
                  key={m.id}
                  onClick={() => onSelect(m)}
                  className="group relative cursor-pointer rounded-2xl
             p-5 pt-6 text-left overflow-hidden
             transition-all duration-300
             hover:-translate-y-0.5
             bg-[linear-gradient(160deg,rgba(22,28,42,0.95),rgba(12,16,26,0.98))]"
                >
                  {/* 流星渐变边框 */}
                  <span
                    className="pointer-events-none absolute inset-0 rounded-2xl
               p-px
               bg-[linear-gradient(135deg,rgba(180,200,255,0.3),rgba(120,150,255,0.12)_35%,rgba(255,200,130,0.12)_65%,rgba(180,200,255,0.05))]
               opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      WebkitMask:
                        "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                      WebkitMaskComposite: "xor",
                      maskComposite: "exclude",
                    }}
                  />
                  {/* 右上角暖光 */}
                  <span
                    className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full
               bg-[radial-gradient(circle,rgba(255,220,150,0.12),transparent_70%)]
               blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  {/* 左下角冷光 */}
                  <span
                    className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full
               bg-[radial-gradient(circle,rgba(120,150,255,0.1),transparent_70%)]
               blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  {/* 流星尾迹 */}
                  <span
                    className="pointer-events-none absolute -top-1 right-4
               h-px w-24 rotate-[-25deg] origin-right
               bg-linear-to-l from-transparent via-white/25 to-white/55
               opacity-60 group-hover:opacity-90 transition-opacity duration-300"
                  />
                  {/* 星点头部 */}
                  <span
                    className="pointer-events-none absolute top-2 right-4
               h-1.5 w-1.5 rounded-full bg-white/75
               shadow-[0_0_8px_2px_rgba(255,255,255,0.45)]
               group-hover:shadow-[0_0_12px_4px_rgba(255,220,150,0.55)]
               transition-shadow duration-300"
                  />

                  <div className="relative mb-2 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_2px_rgba(251,191,36,0.6)]" />
                    <span className="text-sm font-medium text-amber-200/80">
                      {m.nickname}
                    </span>
                  </div>
                  <p className="relative text-sm leading-relaxed text-white/75 line-clamp-1">
                    {m.content}
                  </p>
                  {m.image_url && (
                    <img
                      src={m.image_url}
                      loading="lazy"
                      className="relative mt-3 h-32 w-full rounded-xl object-cover border border-white/10"
                    />
                  )}
                  <div className="relative mt-3 flex items-center justify-between">
                    <p className="text-xs tracking-wider text-white/50">
                      {new Date(m.created_at).toLocaleString("zh-CN", {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-white/45">
                        <span>💬</span>
                        <span>{m.comment_count || 0}</span>
                      </span>
                      <button
                        onClick={(e) => toggleLike(e, m)}
                        className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] transition ${
                          isLiked
                            ? "bg-amber-300/25 text-amber-100 shadow-[0_0_8px_rgba(251,191,36,0.45)]"
                            : "bg-amber-300/10 text-amber-200/75 hover:bg-amber-300/20 hover:text-amber-100"
                        }`}
                      >
                        <span>{isLiked ? "✦" : "✧"}</span>
                        <span>{m.likes || 0}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div ref={sentinelRef} className="h-10" />
        {loading && (
          <p className="text-center text-white/35 text-sm py-4">加载中…</p>
        )}
        {!hasMore && items.length > 0 && (
          <p className="text-center text-white/25 text-sm py-4">没有更多了</p>
        )}
      </div>
    </div>
  );
}
