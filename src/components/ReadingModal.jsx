import { useState, useEffect, useRef, useCallback } from "react";
import { fetchMemories, updateMemoryLikes } from "../api/api";

const PAGE_SIZE = 10;

export default function ReadingModal({
  memories,
  onClose,
  onSelect,
  onLikesChange,
}) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const sentinelRef = useRef(null);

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
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setPage(0);
    setItems([]);
    setHasMore(true);
    loadPage(0, search);
  }, [search, loadPage]);

  useEffect(() => {
    if (!sentinelRef.current || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && hasMore) {
          const next = page + 1;
          setPage(next);
          loadPage(next, search);
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [page, loading, hasMore, search, loadPage]);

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

  return (
    <div className="fixed inset-0 z-30 overflow-y-auto bg-[#090a0f]/95 backdrop-blur-md">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:py-14">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              2026 愿望阅读
            </h2>
            <p className="mt-1 text-sm text-white/40">共 {total} 条回忆</p>
          </div>
          <button
            onClick={onClose}
            aria-label="关闭"
            className="grid place-items-center h-10 w-10 rounded-full border border-white/10 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition"
          >
            ✕
          </button>
        </div>

        <div className="mb-6">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索昵称或内容…"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/35 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
          />
        </div>

        {items.length === 0 && !loading ? (
          <p className="text-center text-white/40 py-20">
            {total === 0 && !search.trim()
              ? "还没有回忆，去留下第一颗星吧"
              : "没有找到匹配的回忆"}
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((m) => {
              const isLiked = liked.includes(m.id);
              return (
                <div
                  key={m.id}
                  onClick={() => onSelect(m)}
                  className="group cursor-pointer rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left hover:bg-white/[0.08] hover:border-amber-300/30 transition-all"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_2px_rgba(251,191,36,0.6)]" />
                    <span className="text-sm font-medium text-amber-200/80">
                      {m.nickname}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-white/75 line-clamp-3">
                    {m.content}
                  </p>
                  {m.image_url && (
                    <img
                      src={m.image_url}
                      loading="lazy"
                      className="mt-3 h-32 w-full rounded-xl object-cover border border-white/10"
                    />
                  )}
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-[10px] tracking-wider text-white/25">
                      {new Date(m.created_at).toLocaleDateString("zh-CN")}
                    </p>
                    <button
                      onClick={(e) => toggleLike(e, m)}
                      className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] transition ${
                        isLiked
                          ? "bg-amber-300/20 text-amber-200"
                          : "bg-white/5 text-white/40 hover:text-white/70"
                      }`}
                    >
                      <span>{isLiked ? "✦" : "✧"}</span>
                      <span>{m.likes || 0}</span>
                    </button>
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
          <p className="text-center text-white/25 text-xs py-4">没有更多了</p>
        )}
      </div>
    </div>
  );
}
