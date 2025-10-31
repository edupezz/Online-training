import {
  Collapse,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  SelectProps,
  Stack,
  SxProps,
  Typography,
} from "@mui/material";
import { useCallback, useId, useRef, useState } from "react";
import { Select } from "@mui/material";
import { Box, borderRadius } from "@mui/system";
import { useToggle } from "@hooks/useToggle";
import { ExpandLess, ExpandMore } from "@mui/icons-material";

type SelectOption = {
  value: string;
  label: string;
};
type SelectDebouncedProps = {
  label?: string;
  placeholder?: string;
  defaultValue?: string;
  options: SelectOption[];
  onChange?: (value: string) => void;
};
const SelectDebounced = ({
  label,
  defaultValue,
  placeholder,
  options,
  onChange,
}: SelectDebouncedProps) => {
  const [value, setValue] = useState<string>(defaultValue ?? "");
  const { value: open, toggle, simpleToggle } = useToggle();
  const id = useId();
  const anchorRef = useRef<HTMLLIElement>(null);

  const valueLabel = options.find(
    ({ value: optionValue }) => optionValue === value
  )?.label;

  const handlerSelectValue = useCallback(
    (newValue: SelectOption) => () => {
      setValue(newValue.value);
      simpleToggle();
      onChange && onChange(newValue.value);
    },
    [onChange]
  );

  return (
    <Stack spacing={2} width="100%">
      {label && (
        <Typography component={"label"} htmlFor={id} color="inherit">
          {label}
        </Typography>
      )}
      <List
        sx={{
          border: (theme) => `2px solid ${theme.palette.editor.dark}`,
          borderRadius: 2,
        }}
      >
        <ListItem
          onClick={toggle()}
          ref={anchorRef}
          secondaryAction={open ? <ExpandLess /> : <ExpandMore />}
        >
          <ListItemText
            primary={
              <Typography
                color={(theme) =>
                  valueLabel
                    ? theme.palette.editor_text.main
                    : theme.palette.editor.dark
                }
              >
                {valueLabel ?? placeholder}
              </Typography>
            }
          ></ListItemText>
        </ListItem>
        <Collapse in={open}>
          {options &&
            options.map((option) => (
              <ListItem onClick={handlerSelectValue(option)} key={option.value}>
                <ListItemText
                  primary={
                    <Typography
                      color={(theme) =>
                        option.value === value
                          ? theme.palette.editor.main
                          : theme.palette.editor_text.main
                      }
                    >
                      {option.label}
                    </Typography>
                  }
                ></ListItemText>
              </ListItem>
            ))}
        </Collapse>
      </List>
    </Stack>
  );
};

export { SelectDebounced };
