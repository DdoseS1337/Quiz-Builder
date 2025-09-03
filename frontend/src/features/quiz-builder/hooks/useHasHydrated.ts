import { useState, useEffect } from "react";
import { useQuizDraft } from "../stores/useQuizDraft";

export function useHasHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const unsub = useQuizDraft.persist?.onFinishHydration?.(() => {
      setHydrated(true);
    });

    if (useQuizDraft.persist?.hasHydrated?.()) {
      setHydrated(true);
    }

    return () => unsub?.();
  }, []);

  return hydrated;
}
