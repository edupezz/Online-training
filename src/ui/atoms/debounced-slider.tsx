import { useDebounce } from "@hooks/useDebounced";
import { SlideProps, Slider } from "@mui/material";
import { useCallback, useEffect, useState } from "react";

type DebouncedSliderProps = Partial<SlideProps> & {
  onChangeDebounced: (value: number) => void;
  step?: number;
  valueLabelDisplay?: string;
};

const DebouncedSlider = ({
  defaultValue,
  onChangeDebounced,
  ...rest
}: DebouncedSliderProps) => {
  const [value, setValue] = useState<number>(defaultValue as number);

  const valueDebounced = useDebounce(value, 500);

  useEffect(() => {
    if (defaultValue !== value)
      onChangeDebounced && onChangeDebounced(valueDebounced);
  }, [valueDebounced]);

  const handlerChangeValue = useCallback((_: any, value: number | number[]) => {
    setValue(value as number);
  }, []);

  return (
    <Slider
      value={value}
      valueLabelFormat={(value) => `${value}%`}
      onChangeCommitted={handlerChangeValue}
      {...(rest as unknown as any)}
    />
  );
};

export { DebouncedSlider };
