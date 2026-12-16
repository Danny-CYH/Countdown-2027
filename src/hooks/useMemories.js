import { useEffect, useState } from "react";
import {
  fetchMemories,
  subscribeMemories,
  unsubscribeMemories,
} from "../api/api";

export function useMemories() {
  const [memories, setMemories] = useState([]);

  useEffect(() => {
    let channel;
    fetchMemories()
      .then((data) => {
        console.log("memories with likes:", data);
        setMemories(data);
      })
      .catch((err) => console.error("load memories error:", err));

    channel = subscribeMemories(
      (newMemory) =>
        setMemories((prev) =>
          prev.some((m) => m.id === newMemory.id) ? prev : [...prev, newMemory],
        ),
      (updated) =>
        setMemories((prev) =>
          prev.map((m) =>
            m.id === updated.id ? { ...m, likes: updated.likes } : m,
          ),
        ),
    );

    return () => {
      if (channel) unsubscribeMemories(channel);
    };
  }, []);

  return { memories, setMemories };
}
