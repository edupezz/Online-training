import { useCallback, useRef } from "react";
import { Box } from "@mui/system";
import {
  Icon,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
} from "@mui/material";
import { useToggle } from "@hooks/useToggle";
import { LessonTypeIcons } from "@ui/icons/lesson-type-icons";
import { Lessons } from "@models/Lessons";

type LessonIconSelectorProps = {
  icon: Lessons.LessonTypes;
  onChange: (key: Lessons.LessonTypes) => Promise<void>;
  disabled?: boolean;
};
const LessonIconSelector = ({
  icon,
  onChange,
  disabled,
}: LessonIconSelectorProps) => {
  const { value: open, toggle } = useToggle();
  const buttonIcons = useRef<HTMLButtonElement | null>(null);
  const handlerChangeIcon = useCallback(
    (icon: Lessons.LessonTypes) => async () => {
      toggle(false)();
      await onChange(icon);
    },
    []
  );
  return (
    <Box>
      <IconButton
        disabled={disabled}
        ref={buttonIcons}
        sx={{
          color: "#000",
        }}
        onClick={toggle()}
      >
        {LessonTypeIcons[icon]}
      </IconButton>
      <Menu
        anchorEl={buttonIcons.current}
        open={open}
        anchorOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        {Object.keys(LessonTypeIcons).map((key) => (
          <MenuItem
            key={key}
            onClick={handlerChangeIcon(key as Lessons.LessonTypes)}
          >
            <ListItemIcon>
              <Icon
                sx={{
                  color: key === icon ? "#d7a10c" : "#000",
                }}
              >
                {LessonTypeIcons[key as keyof typeof LessonTypeIcons]}
              </Icon>
            </ListItemIcon>
            <ListItemText primary={key} />
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

export { LessonIconSelector };
