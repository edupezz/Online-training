import { Button, ButtonProps, makeStyles } from "@mui/material";
import { ReactNode } from "react";

type ButtonEditorProps = {
  children: ReactNode;
} & ButtonProps;

export const ButtonEditor = ({ children, ...props }: ButtonEditorProps) => (
  <Button color="editor" sx={{ px: 2, py: 1 }} {...props}>
    {children}
  </Button>
);
