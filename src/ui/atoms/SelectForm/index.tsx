import { MenuItem, SelectProps, SxProps, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { forwardRef, useId } from "react";
import { ErrorOption } from "react-hook-form";

import { SelectMaterial, Label } from "./styles";
interface SelectForm extends Omit<SelectProps, "error"> {
  boxStyles?: SxProps;
  label?: string;
  error: { [key: string]: ErrorOption };
  name: string;
  type?: string;
  options?: {
    value: string | number | readonly string[] | undefined;
    label: string;
  }[];
}
const SelectForm = forwardRef<HTMLInputElement, SelectForm>(
  ({ label, boxStyles, name, error, options, ...rest }, ref) => {
    const id = useId();
    return (
      <Box sx={boxStyles}>
        {label && <Label htmlFor={id}>{label}</Label>}
        <SelectMaterial
          id={id}
          name={name}
          {...rest}
          ref={ref}
          className={error[name] ? "invalid" : ""}
        >
          {options &&
            options.map((option) => (
              <MenuItem key={option.value?.toString()} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
        </SelectMaterial>
        {error[name] && (
          <Box display={"flex"} justifyContent="start" mt={0.8}>
            <Typography color={"#9E145B"} fontSize=".8rem">
              {error[name].message}
            </Typography>
          </Box>
        )}
      </Box>
    );
  }
);

export { SelectForm };
