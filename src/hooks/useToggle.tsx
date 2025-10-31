import { useCallback, useEffect, useRef, useState } from "react";

export const useToggle = (initialValue: boolean = false) => {
  const [value, setValue] = useState(initialValue);
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);
  const timer = useRef<any>(null);
  const toggle = useCallback(
    (newValue?: boolean, delay?: number) => () => {
      clearTimeout(timer.current);
      if (delay !== undefined) {
        timer.current = setTimeout(
          () => setValue((oldValue) => newValue ?? !oldValue),
          delay
        );
      } else setValue((oldValue) => newValue ?? !oldValue);
    },
    []
  );
  const simpleToggle = useCallback(() => {
    setValue((oldValue) => !oldValue);
  }, []);

  return { value, toggle, simpleToggle };
};
