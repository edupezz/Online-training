import { Stack, SxProps, Typography } from "@mui/material";
import { Box } from "@mui/system";
import {
  forwardRef,
  InputHTMLAttributes,
  DetailedHTMLProps,
  useId,
  ReactNode,
} from "react";
import { ErrorOption } from "react-hook-form";

import { Input, Label } from "./styles";
interface InputForm
  extends DetailedHTMLProps<
    InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  boxStyles?: SxProps;
  inputWrapperStyles?: SxProps;
  label?: string;
  error?: { [key: string]: ErrorOption | any };
  name?: string;
  type?: string;
  iconEnd?: ReactNode;
  iconStart?: ReactNode;
}
const InputForm = forwardRef<HTMLInputElement, InputForm>(
  (
    {
      label,
      boxStyles,
      name,
      error,
      iconEnd,
      iconStart,
      inputWrapperStyles,
      ...rest
    },
    ref
  ) => {
    const id = useId();
    const names = name?.split(".");
    let err = error;
    names?.forEach((element) => {
      err = err ? err[element] : undefined;
    });
    return (
      <Box color={"#000"} sx={boxStyles}>
        {label && <Label htmlFor={id}>{label}</Label>}
        <Stack
          border={"2px solid #d9d9d9"}
          direction="row"
          borderRadius={0.5}
          alignItems={"center"}
          display="flex"
          spacing={1}
          px={1}
          sx={inputWrapperStyles}
        >
          {iconStart}

          <Input
            id={id}
            name={name}
            {...rest}
            ref={ref}
            className={error && name && error[name] ? "invalid" : ""}
          />
          {iconEnd}
        </Stack>
        {err && name && (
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

export { InputForm };
