import { Close } from "@mui/icons-material";
import { Chip, MenuItem, SelectProps, SxProps, Typography } from "@mui/material";
import { Box } from "@mui/system";
import {
  forwardRef,
  useCallback,
  useId,
} from "react";
import { ErrorOption } from "react-hook-form";

import { SelectMaterial, Label } from "./styles";
interface ChipFormProps
  extends Omit<SelectProps, 'error'> {
  boxStyles?: SxProps;
  label?: string;
  error: { [key: string]: ErrorOption };
  name: string;
  type?: string;
  options?: any[];
  labelKey?: string;
  valueKey?: string;
  onDelete?: (value: any) => void;
  chipBackgroundColor?: string;
  chipColor?: string;
  chipIconColor?: string;
}

const ChipForm = forwardRef<HTMLInputElement, ChipFormProps>(
  ({ 
    label,
    boxStyles,
    name,
    error,
    options,
    labelKey,
    valueKey,
    onDelete = () => {},
    chipBackgroundColor = "#FFEDAF",
    chipColor = "#705F25",
    chipIconColor = "#776420",
    ...rest }, ref) => {
    const id = useId();
    const getLabel = useCallback((value: any) => {
      const option = options?.find(item => item[valueKey || 'value'] === value)
      if(option){
        return labelKey ? option[labelKey] : option.label
      }
    }, [options])
    return (
      <Box sx={boxStyles}>
        {label && <Label htmlFor={id}>{label}</Label>}
        <SelectMaterial
          id={id}
          name={name}
          {...rest}
          multiple
          ref={ref}
          className={error[name] ? "invalid" : ""}
          renderValue={(selected: any) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected?.map((value: any) => (
                <Chip
                  key={value}
                  label={getLabel(value)}
                  onDelete={() => onDelete(value)}
                  sx={{
                    background: chipBackgroundColor,
                    color: chipColor
                  }}
                  deleteIcon={
                    <Close
                      onMouseDown={(event) => event.stopPropagation()}
                      sx={{ color: chipIconColor}}
                    />
                  }
                />
              ))}
            </Box>
          )}
        >
          {options && options.map(option => (
            <MenuItem
              key={valueKey ? option[valueKey] : option?.value?.toString()}
              value={valueKey ? option[valueKey] : option?.value}
            >
              {labelKey? option[labelKey] : option.label}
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

export { ChipForm };