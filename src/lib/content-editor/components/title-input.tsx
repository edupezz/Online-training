import { useDebounce } from "@hooks/useDebounced";
import { SxProps } from "@mui/material";
import { InputCourseEditor } from "@ui/atoms/InputCourseEditor";
import { ChangeEvent, useCallback, useEffect, useState } from "react";

type TitleInput = {
  label?: string;
  title: string;
  onChange: (tile: string) => void;
  placeholder?: string;
  inputWrapperStyles?: SxProps;
  type?: string;
};
const TitleInput = ({
  onChange,
  label,
  title,
  placeholder,
  inputWrapperStyles,
  type = "text",
}: TitleInput) => {
  const [value, setValue] = useState<string>(title);
  const valueDebounced = useDebounce(value, 500);

  useEffect(() => {
    if (valueDebounced !== title) onChange(valueDebounced);
  }, [valueDebounced]);

  const handlerValueChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = event.currentTarget.value;
      setValue(value);
    },
    []
  );

  return (
    <InputCourseEditor
      label={label}
      value={value}
      placeholder={placeholder}
      type={type}
      onChange={handlerValueChange}
      boxStyles={{ flex: 1, flexGrow: 1 }}
      inputWrapperStyles={inputWrapperStyles}
    />
  );
};

export { TitleInput };
