import { useEffect } from "react";
import { useStudio } from "@/lib/studio-store";

export function Hydrate() {
  useEffect(() => {
    let alive = true;
    void Promise.resolve(useStudio.persist.rehydrate()).then(() => {
      if (alive) useStudio.getState().setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);
  return null;
}
