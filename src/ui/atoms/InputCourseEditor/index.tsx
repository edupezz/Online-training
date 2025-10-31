import {
  FormControl,
  InputBase,
  InputProps,
  Stack,
  SxProps,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import { forwardRef, useId, ReactNode } from "react";
import { ErrorOption } from "react-hook-form";

interface InputForm extends InputProps {
  boxStyles?: SxProps;
  inputWrapperStyles?: SxProps;
  WrapperStyles?: SxProps;

  label?: string;
  errors?: { [key: string]: ErrorOption | any };
  iconEnd?: ReactNode;
  iconStart?: ReactNode;
}
const InputCourseEditor = forwardRef<HTMLInputElement, InputForm>(
  (
    {
      label,
      boxStyles,
      name,
      errors,
      iconEnd,
      iconStart,
      inputWrapperStyles,
      ...rest
    },
    ref
  ) => {
    const id = useId();
    const names = name?.split(".");
    let err = errors;
    names?.forEach((element) => {
      err = err ? err[element] : undefined;
    });
    return (
      <FormControl
        component={Stack}
        spacing={2}
        sx={{ color: "#fff", flex: 1 }}
      >
        {label && (
          <Typography
            component={"label"}
            htmlFor={id}
            color="inherit"
            textTransform={"capitalize"}
          >
            {label}
          </Typography>
        )}
        <Stack
          borderBottom={(theme) => `2px solid ${theme.palette.editor.dark}`}
          direction="row"
          borderRadius={0.5}
          alignItems={"center"}
          display="flex"
          spacing={1}
          px={1}
          sx={inputWrapperStyles}
        >
          {iconStart}

          <InputBase
            id={id}
            name={name}
            ref={ref}
            sx={{ color: "inherit", "::placeholder": { color: "#D9D9D9" } }}
            placeholder="dadad"
            fullWidth
            {...rest}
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
      </FormControl>
    );
  }
);

export { InputCourseEditor };
