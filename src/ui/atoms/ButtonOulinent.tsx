import { Button, ButtonProps } from "@mui/material";
import React, { ReactNode } from "react";

interface ButtonOutlinedProps extends ButtonProps {}

const ButtonOutlined = ({ sx, ...rest }: ButtonOutlinedProps) => {
  return (
    <Button
      variant="outlined"
      sx={{
        color: "#000",
        borderColor: "#000",
        fontSize: "1.1875rem",
        lineHeight: "1.4375rem",
        py: "8px",
        px: "23px",
        ...sx,
      }}
      {...rest}
    />
  );
};

export { ButtonOutlined };
