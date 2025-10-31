import { useToggle } from "@hooks/useToggle";
import { IconButton, Menu, MenuItem, SxProps, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { useCallback, useRef } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

type LabelOption<T> = ((data?: T) => string) | string;
interface DropdownProps<T = any> {
  disabled?: boolean;
  options: { label: LabelOption<T>; onClick?: (data?: T) => void }[];
  data?: T;
  sx?: SxProps;
  ButtonStyle?: SxProps;
  MenuStyle?: SxProps;
  placeholder?: string;
  icon?: any;
  onlyIcon?: boolean;
  hiddePlaceholderOnOpen?: boolean;
}

const Dropdown = <T extends any>({
  disabled,
  icon,
  placeholder,
  options,
  sx,
  ButtonStyle,
  data,
  onlyIcon,
  hiddePlaceholderOnOpen,
}: DropdownProps<T>) => {
  const { value: open, toggle } = useToggle();
  const anchorRef = useRef<HTMLDivElement>(null);
  const handlerClickOptionClick = useCallback(
    (fn?: (data?: T) => void) => () => {
      if (fn) {
        if (data) return fn(data);
        fn();
        toggle(false)();
      }
    },
    [data]
  );
  return (
    <Box sx={{ width: "fit-content", ...sx }} position="relative">
      <IconButton
        sx={{
          borderRadius: 1,
          background: open ? "#000000" : "#F5F4F7",
          color: open ? "#F5F4F7" : "#000000",
          ":hover": {
            background: "#000000",
            color: "#F5F4F7",
            outline: "none",
          },
          ...ButtonStyle,
        }}
        onClick={toggle(true)}
      >
        {!onlyIcon && (
          <Typography color={"currentcolor"}>
            {placeholder ?? "Option"}
          </Typography>
        )}
        {icon ?? (
          <KeyboardArrowDownIcon sx={{ rotate: open ? "-90deg" : "none" }} />
        )}
      </IconButton>

      <Box
        ref={anchorRef}
        sx={{
          top: hiddePlaceholderOnOpen ? 0 : "auto",
          bottom: !hiddePlaceholderOnOpen ? -1 : "auto",
          right: 0,
          position: "absolute",
        }}
      >
        <Menu
          open={open}
          anchorEl={anchorRef?.current}
          onClose={toggle(false)}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          PaperProps={{
            sx: {
              background: "#000",
            },
          }}
        >
          {options.map(({ label, onClick }, index) => (
            <MenuItem
              disabled={disabled}
              key={index}
              onClick={handlerClickOptionClick(onClick)}
              sx={{
                color: "#fff",
                fontFamily: "Montserrat",
                fontWeight: 500,
              }}
            >
              {typeof label === "string" ? label : label(data)}
            </MenuItem>
          ))}
        </Menu>
      </Box>
    </Box>
  );
};

export { Dropdown };
