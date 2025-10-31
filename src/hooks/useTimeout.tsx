import { useEffect, useRef, useState } from "react";

export function useTimeout(action: (() => void) | null, timer?: number) {
  const [count, setCount] = useState(timer ?? 3 * 1e3);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (!action) return;
    if (count / 1e3 < 1) {
      action();
      clearInterval(timerRef.current);
    }
  }, [count, action]);

  useEffect(() => {
    if (!action) return;
    if (count / 1e3 >= 1)
      timerRef.current = setInterval(() => {
        setCount((count) => count - 1000);
      }, 1000);

    return () => {
      timerRef.current && clearInterval(timerRef.current);
    };
  }, [action, timer, count]);

  return count / 1e3;
}
