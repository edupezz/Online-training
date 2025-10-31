import { useObservable } from "@hooks/useObservable";
import { ReactNode, useRef } from "react";
import { Fade, Box } from "@mui/material";

type FadeInObservableProps = {
  children: ReactNode | ReactNode[];
};
const FadeInObservable = ({ children }: FadeInObservableProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const onScreen = useObservable(ref, {
    once: true,
    margin: "-30%",
  });

  return (
    <Fade in={onScreen} timeout={{ appear: 400, enter: 600 }}>
      <Box ref={ref}>{children}</Box>
    </Fade>
  );
};

export { FadeInObservable };
