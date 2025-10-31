import { Divider, ListItem, ListItemText, Stack } from "@mui/material";
import { ModuleAndLessonsTitleInput } from "./module-and-lesson-title-input";
import { Box } from "@mui/system";

type ModuleAndLessonsInputProps = {
  modules_id?: number;
  moduleActualOrder?: number;
};
const ModuleAndLessonsInput = ({
  modules_id,
  moduleActualOrder,
}: ModuleAndLessonsInputProps) => {
  return (
    <>
      <ListItem>
        <ListItemText
          primary={
            <Stack direction={"row"} spacing={1}>
              <Box></Box>
              <ModuleAndLessonsTitleInput
                modules_id={modules_id}
                moduleActualOrder={moduleActualOrder}
              />
            </Stack>
          }
        />
      </ListItem>
      <ListItem>
        <ListItemText
          sx={{ display: "flex", justifyContent: "end" }}
          secondary={
            <Stack component={"span"} spacing={4} direction="row">
              <Box
                component={"span"}
                sx={{
                  ">kbd": {
                    color: "currentcolor",
                    fontWeight: 600,
                    textTransform: "capitalize",
                  },
                }}
              >
                <kbd>Enter</kbd> to add Lesson
              </Box>
              <Divider
                component={"span"}
                variant="middle"
                orientation="vertical"
                flexItem
                sx={{ borderColor: "currentColor" }}
              />
              <Box
                component={"span"}
                sx={{
                  ">kbd": {
                    color: "currentcolor",
                    fontWeight: 600,
                    textTransform: "capitalize",
                  },
                }}
              >
                <kbd>Shift</kbd> + <kbd>Enter</kbd> to add module
              </Box>
            </Stack>
          }
        />
      </ListItem>
    </>
  );
};

export { ModuleAndLessonsInput };
