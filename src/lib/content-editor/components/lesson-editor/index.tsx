import { Box, List, Stack } from "@mui/material";
import { LessonsItem } from "./lesson-item";
import { Lessons } from "@models/Lessons";
import { useCallback } from "react";
import { ModuleAndLessonsInput } from "../module-and-lesson-creator/module-and-lesson-input";
import { CourseModule } from "@models/Course/CourseSections";
import useEventListener from "@hooks/useEventListener";

type LessonsEditorProps = {
  module?: Pick<CourseModule.Module, "id" | "order">;
  lessons?: Omit<Lessons, "blocks">[];
};
const LessonsEditor = ({ module, lessons }: LessonsEditorProps) => {
  const handlerRemove = useCallback(
    (lesson: Omit<Lessons, "blocks">) => async () => {
      useEventListener.dispatchEvent("open-delete-lesson-or-module", {
        data: lesson,
        type: "lesson",
      });
    },
    []
  );

  return (
    <Box borderRadius={2}>
      <Stack spacing={4}>
        <List
          component="div"
          sx={{
            bgcolor: "#F1F1F1",
          }}
        >
          {lessons &&
            lessons.map((lesson, index) => (
              <LessonsItem
                key={lesson.id}
                lesson={lesson}
                canMoveUp={index > 0 && lessons.length > 1}
                canMoveDown={index + 1 < lessons.length && lessons.length > 1}
                onRemove={handlerRemove(lesson)}
              />
            ))}
          <ModuleAndLessonsInput
            modules_id={module?.id}
            moduleActualOrder={module?.order}
          />
        </List>
      </Stack>
    </Box>
  );
};

export { LessonsEditor };
export default LessonsEditor;
