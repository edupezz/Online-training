import { Button, ButtonProps } from "@mui/material";
import React, { ReactNode } from "react";

interface ButtonDefaultProps extends ButtonProps {
  children: ReactNode;
}

const ButtonDefault: React.FC<ButtonDefaultProps> = ({
  children,
  sx,
  ...rest
}) => {
  return (
    <Button
      sx={{
        textTransform: "none",
        bgcolor: "#000000",
        color: "#fff",
        py: "22px",
        fontFamily: "Montserrat",
        fontWeight: 500,
        "&:hover": { bgcolor: "#000000" },
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Button>
  );
};

export { ButtonDefault };
