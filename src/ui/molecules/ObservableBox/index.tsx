import { ObservableProvider } from "@context/ObservableContext";
import { ReactNode, useRef } from "react";
import Box from "@mui/material/Box";

type ObservableBoxProps = {
  children: ReactNode | ReactNode[];
};
const ObservableBox = ({ children }: ObservableBoxProps) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <ObservableProvider wrapperRef={ref}>
      <Box
        maxHeight={"100vh"}
        width={"100%"}
        sx={{ overflowY: "scroll" }}
        ref={ref}
      >
        {children}
      </Box>
    </ObservableProvider>
  );
};

export { ObservableBox };
