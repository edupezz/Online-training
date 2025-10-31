import { SxProps, Typography } from "@mui/material";
import { Box } from "@mui/system";
import {
  forwardRef,
  InputHTMLAttributes,
  DetailedHTMLProps,
  useId,
} from "react";
import { ErrorOption } from "react-hook-form";

import { Input, Label } from "./styles";
interface TextareaForm
  extends DetailedHTMLProps<
    InputHTMLAttributes<HTMLTextAreaElement>,
    HTMLTextAreaElement
  > {
  boxStyles?: SxProps;
  label?: string;
  error: { [key: string]: ErrorOption | any };
  name: string;
  type?: string;
}
const TextareaForm = forwardRef<HTMLTextAreaElement, TextareaForm>(
  ({ label, boxStyles, name, error, ...rest }, ref) => {
    const id = useId();
    const names = name.split('.')
    let err = error;
    names.forEach(element => {
      err = err ? err[element] : undefined
    });
    return (
      <Box sx={boxStyles}>
        {label && <Label htmlFor={id}>{label}</Label>}
        <Input
          id={id}
          name={name}
          {...rest}
          ref={ref}
          className={err ? "invalid" : ""}
        />
        {err && (
          <Box display={"flex"} justifyContent="start" mt={0.8}>
            <Typography color={"#9E145B"} fontSize=".8rem">
              {err.message}
            </Typography>
          </Box>
        )}
      </Box>
    );
  }
);

export { TextareaForm };
