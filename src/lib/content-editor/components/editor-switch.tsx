import { Switch, Typography } from "@mui/material";
import { Stack } from "@mui/system";
import { ChangeEvent, useCallback } from "react";

type EditorSwitchPros = {
  checked?: boolean;
  onChange?: (value: boolean) => void;
  label?: string;
};
const EditorSwitch = ({ label, checked, onChange }: EditorSwitchPros) => {
  const handlerChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const newValue = event.currentTarget.checked;
      onChange && onChange(newValue);
    },
    [onChange]
  );

  return (
    <Stack direction={"row"} spacing={1} alignItems="center">
      <Switch color="info" onChange={handlerChange} checked={checked} />
      {label && (
        <Typography
          fontWeight={400}
          color={(theme) => theme.palette.editor_text.light}
        >
          {label}
        </Typography>
      )}
    </Stack>
  );
};

export { EditorSwitch };
