import { MutableRefObject, ReactNode, createContext, useRef } from "react";

type ObservableContextProps = {
  wrapperRef?: MutableRefObject<null | HTMLElement>;
  rootMargin?: string;
};
export const ObservableContext = createContext({} as ObservableContextProps);

type ObservableProviderProps = {
  wrapperRef?: MutableRefObject<null | HTMLElement>;
  children: ReactNode | ReactNode[];
  rootMargin?: string;
};

export function ObservableProvider({
  wrapperRef,
  children,
  rootMargin,
}: ObservableProviderProps) {
  return (
    <ObservableContext.Provider value={{ wrapperRef, rootMargin }}>
      {children}
    </ObservableContext.Provider>
  );
}
