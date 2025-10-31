import { Box } from "@mui/material";
import { BoxProps } from "@mui/system";
import React, { ReactNode } from "react";

interface TitleProps extends BoxProps {}
const Title = ({ sx, component, ...rest }: TitleProps) => {
  return (
    <Box
      component={component ?? "h1"}
      sx={{
        fontFamily: "Montserrat",
        fontSize: "1.75rem",
        fontWeight: 500,
        lineHeight: "2.125rem",
        margin: 0,
        p: 0,
        ...sx,
      }}
      {...rest}
    />
  );
};

export { Title };
