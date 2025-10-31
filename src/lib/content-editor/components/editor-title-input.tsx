import { useDebounce } from "@hooks/useDebounced";
import { useToggle } from "@hooks/useToggle";
import { Typography } from "@mui/material";
import {
  ChangeEvent,
  forwardRef,
  HTMLAttributes,
  useCallback,
  useEffect,
  useState,
} from "react";

type TitleInputProps = {
  disabled?: boolean;
  onChangeTitle: (value: string) => void;
} & HTMLAttributes<HTMLInputElement>;
const TitleInput = forwardRef<HTMLInputElement, TitleInputProps>(
  ({ defaultValue, onChangeTitle, ...rest }, ref) => {
    const { toggle, value: error } = useToggle(false);
    const [value, setValue] = useState(defaultValue ?? "");
    const valueDebounced = useDebounce(value, 500);

    const handlerChange = useCallback(
      (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.currentTarget.value;
        if (value.trim() === "") toggle(true)();
        else toggle(false)();
        setValue(value);
      },
      []
    );

    useEffect(() => {
      if (valueDebounced !== defaultValue && !error)
        String(valueDebounced).trim() !== "" && onChangeTitle(valueDebounced);
    }, [valueDebounced, error]);

    return (
      <Typography
        value={value}
        onChange={handlerChange}
        sx={{
          border: "none",
          borderBottom: error ? "1px solid red" : "none",
          color: error ? "red" : "currentcolor",
          ":disabled": {
            opacity: 0.4,
          },
          width: "80%",
        }}
        component={"input"}
        ref={ref}
        {...rest}
      />
    );
  }
);

export { TitleInput };
