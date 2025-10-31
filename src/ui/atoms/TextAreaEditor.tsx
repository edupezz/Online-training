import { ChangeEvent, useCallback, useEffect, useId, useState } from "react";

import {
  TextAreaResponsive,
  TextAreaResponsiveProps,
} from "@ui/atoms/text-area-responsive";
import { useDebounce } from "@hooks/useDebounced";
import { Stack } from "@mui/system";
import { Typography } from "@mui/material";

interface TextAreaEditorProps extends TextAreaResponsiveProps {
  onChangeDebounced: (value: string) => void;
  label?: string;
}

const TextAreaEditor = ({
  label,
  defaultValue,
  onChangeDebounced,
  ref,
  ...rest
}: TextAreaEditorProps) => {
  const [value, setValue] = useState<string>((defaultValue as string) ?? "");
  const valueDebounced = useDebounce(value, 500);

  useEffect(() => {
    if (valueDebounced !== defaultValue) onChangeDebounced(valueDebounced);
  }, [valueDebounced]);

  const handlerValueChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) => {
      const value = event.currentTarget.value;
      setValue(value);
    },
    []
  );
  const id = useId();
  return (
    <Stack spacing={1}>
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
      <TextAreaResponsive
        id={id}
        defaultValue={defaultValue}
        onChange={handlerValueChange}
        {...rest}
      />
    </Stack>
  );
};

export { TextAreaEditor };
