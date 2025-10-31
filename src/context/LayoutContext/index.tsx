import { createContext, ReactNode, RefObject, useCallback } from "react";

type LayoutContextProps = {
  toogleLayoutVisibilite: (value?: boolean) => () => void;
  scrollTo: (top: number) => void;
  scrollToBottom: () => void;
};

export const LayoutContext = createContext<LayoutContextProps>(
  {} as LayoutContextProps
);

type LayoutContextProviderProps = {
  children: ReactNode;
  toogleLayoutVisibilite: (value?: boolean) => () => void;
  wrapper: RefObject<HTMLDivElement | null>;
};

export const LayoutContextProvider = ({
  toogleLayoutVisibilite,
  children,
  wrapper,
}: LayoutContextProviderProps) => {
  const scrollTo = useCallback((top: number) => {
    if (wrapper.current) {
      wrapper.current.scrollTo({
        top: wrapper.current.scrollHeight - window.innerHeight + top,
        behavior: "smooth",
      });
    }
  }, []);
  const scrollToBottom = useCallback(() => {
    if (wrapper.current) {
      wrapper.current.scrollTo({
        top: wrapper.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, []);

  return (
    <LayoutContext.Provider
      value={{ toogleLayoutVisibilite, scrollTo, scrollToBottom }}
    >
      {children}
    </LayoutContext.Provider>
  );
};
