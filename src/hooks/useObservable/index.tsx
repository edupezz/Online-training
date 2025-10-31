import { ObservableContext } from "@context/ObservableContext";
import {
  MutableRefObject,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export function useObservable(
  ref: MutableRefObject<null | HTMLElement>,
  options?: Partial<{ margin: string; once: boolean; onShow?: () => void }>
) {
  const { wrapperRef, rootMargin } = useContext(ObservableContext);

  const [isIntersecting, setIntersecting] = useState(false);

  const isMouthOnce = useRef(false);

  useEffect(() => {
    if (isMouthOnce.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (isMouthOnce.current) return;

        if (options?.once && entry.isIntersecting) {
          isMouthOnce.current = entry.isIntersecting;
          options?.onShow && options.onShow();
        }
        setIntersecting(entry.isIntersecting);
      },
      {
        rootMargin: rootMargin ?? options?.margin,
        root: wrapperRef?.current ?? null,
        threshold: [...Array(100).keys()].map((x) => x / 100),
      }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) observer.unobserve(ref.current as HTMLElement);
    };
  }, [options?.onShow]);
  return isIntersecting;
}
