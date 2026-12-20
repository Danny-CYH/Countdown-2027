import { useState } from "react";

export function useInfoModal(storageKey = "info_seen") {
  const [info, setInfo] = useState(() => {
    if (typeof window === "undefined") return false;
    const seen = localStorage.getItem(storageKey);
    if (!seen) {
      localStorage.setItem(storageKey, "1");
      return true;
    }
    return false;
  });

  return { info, setInfo };
}
