import { useEffect, useState } from "react";
import useReveal from "./useReveal";

const easeOutCubic = (p) => 1 - Math.pow(1 - p, 3);

/** Animates from 0 to `target` when the returned ref scrolls into view. */
export default function useCountUp(target, duration = 1600) {
  const [ref, visible] = useReveal();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;
    let start = null;
    let frame;
    const tick = (now) => {
      start ??= now;
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * easeOutCubic(progress)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, target, duration]);

  return [ref, value];
}
