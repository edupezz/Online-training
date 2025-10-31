import {
  Checkbox,
  ListItemText,
  MenuItem,
  Select,
  SelectChangeEvent,
  SelectProps,
  colors,
} from "@mui/material";
import {
  ForwardedRef,
  forwardRef,
  ReactNode,
  useCallback,
  useState,
} from "react";

type Option = { [key: string]: any };

interface MultiSelectorProps<T extends Option> extends SelectProps {
  options: T[];
  labelKey: keyof T;
  valueKey: keyof T;
  placeholder?: string;
  getValues?: (value: string[]) => void;
}

function Selector<T extends Option>(
  {
    options,
    valueKey,
    labelKey,
    defaultValue,
    placeholder,
    onChange,
    getValues = (value) => {},
    sx,
  }: MultiSelectorProps<T>,
  ref?: ForwardedRef<HTMLSelectElement>
) {
  const [selectedOptions, setSelectedOptions] = useState<string[]>(
    (defaultValue as string[]) ?? ["all"]
  );

  const handlerChange = useCallback(
    (event: SelectChangeEvent<string[]>, target: ReactNode) => {
      const values = event.target.value as string[];
      const selectedValues = () => {
        if (values.length < 1) return ["all"];
        if (values.includes("all"))
          if (selectedOptions.includes("all"))
            return values.filter((option) => option != "all");
          else return ["all"];

        return values;
      };
      setSelectedOptions(selectedValues());
      getValues(selectedValues());
      onChange && onChange(event, target);
    },
    [onChange, selectedOptions]
  );
  return (
    <Select
      value={selectedOptions}
      multiple={true}
      ref={ref}
      displayEmpty={true}
      onChange={handlerChange}
      sx={{
        background: "#D5D5DC",
        border: 0,
        fontWeight: 600,
        "[aria-expanded=true]": {
          background: "#000",
          color: "#fff",
        },
        "& .MuiInputBase-input": { py: 1, px: 2 },
        ...sx,
      }}
      renderValue={(selected: string[]) => {
        if (selected.includes("all")) return placeholder ?? "All";
        const selectedOption = options.filter((option) =>
          selected.includes(option[valueKey])
        );
        return selectedOption
          .reduce((arr, option) => [...arr, option[labelKey]], [] as string[])
          .join(", ");
      }}
    >
      <MenuItem value={"all"}>
        <Checkbox checked={selectedOptions.includes("all")} />
        <ListItemText primary={placeholder} />
      </MenuItem>
      {options.map((option, index) => (
        <MenuItem key={index} value={option[valueKey]}>
          <Checkbox
            checked={
              selectedOptions.indexOf(option[valueKey]) > -1 ||
              selectedOptions.includes("all")
            }
          />
          <ListItemText primary={option[labelKey]} />
        </MenuItem>
      ))}
    </Select>
  );
}

const MultiSelector = forwardRef(Selector) as <T extends Option>(
  props: MultiSelectorProps<T>,
  ref?: ForwardedRef<HTMLSelectElement>
) => ReturnType<typeof Selector>;

export { MultiSelector };
