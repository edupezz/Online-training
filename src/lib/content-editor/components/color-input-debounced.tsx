import { useDebounce } from "@hooks/useDebounced";
import { InputBase, SxProps, Typography } from "@mui/material";
import { Box, Stack } from "@mui/system";
import { InputCourseEditor } from "@ui/atoms/InputCourseEditor";
import { ChangeEvent, useCallback, useEffect, useId, useState } from "react";

type ColorInput = {
  label?: string;
  defaultValue?: string;
  onChange: (tile: string) => void;
  placeholder?: string;
  inputWrapperStyles?: SxProps;
};
const ColorInput = ({
  onChange,
  label,
  defaultValue,
  placeholder,
  inputWrapperStyles,
}: ColorInput) => {
  const [value, setValue] = useState<string>(defaultValue ?? "");
  const valueDebounced = useDebounce(value, 500);
  const id = useId();
  useEffect(() => {
    if (valueDebounced !== defaultValue) onChange(valueDebounced);
  }, [valueDebounced]);

  const handlerValueChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = event.currentTarget.value;
      setValue(value);
    },
    []
  );

  return (
    <Stack spacing={2}>
      {label && (
        <Typography
          component={"label"}
          htmlFor={id}
          color="inherit"
          fontWeight={"600"}
        >
          {label}
        </Typography>
      )}
      <Stack direction={"row"} spacing={2} alignItems="center">
        <Box
          component={"label"}
          htmlFor={id}
          position="relative"
          display={"flex"}
          borderRadius={80}
          sx={{
            ">input": { position: "absolute", opacity: 0, bottom: "-1rem" },
          }}
          width="2rem"
          height="2rem"
          bgcolor={value}
        >
          <input
            id={id}
            type="color"
            value={value}
            onChange={handlerValueChange}
          />
        </Box>
        <Typography
          component={"label"}
          htmlFor={id}
          color="inherit"
          fontWeight={"600"}
        >
          {value}
        </Typography>
      </Stack>
    </Stack>
  );
};

export { ColorInput };
