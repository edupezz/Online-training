import { Box, BoxProps } from "@mui/material";
import { forwardRef } from "react";

interface TextPreFormattedProps extends BoxProps {}
export const TextPreFormatted = forwardRef<
  HTMLDivElement,
  TextPreFormattedProps
>(({ component, color, sx, ...rest }, ref) => {
  return (
    <Box
      component={component ?? "div"}
      sx={{
        fontFamily: "'Montserrat',sans-serif",
        color: color ?? "#383838",
        fontSize: "1.375rem",
        lineHeight: "2.5rem",
        wordBreak: "break-word",
        ul: {
          listStyle: "inside",
        },
        sub: {
          fontSize: "0.75rem",
        },
        h2: {
          color: color ?? "#000",
          fontSize: "1.5rem",
        },
        strong: {
          color: color ?? "#000",
        },
        ...sx,
      }}
      {...rest}
      ref={ref}
    />
  );
});
