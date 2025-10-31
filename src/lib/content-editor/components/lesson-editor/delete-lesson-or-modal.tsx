import useEventListener from "@hooks/useEventListener";
import { useToggle } from "@hooks/useToggle";
import { Box } from "@mui/system";
import { SimpleModal } from "@ui/atoms/SimpleModal";
import { useCallback, useEffect, useState } from "react";
import { useCourseStore } from "@stores/course";
import { Button, Container, Stack, Typography } from "@mui/material";
import { Lessons } from "@models/Lessons";
import { CourseModule } from "@models/Course/CourseSections";
import { useHandlerError } from "@utils/useHadlerError";
import { useToast } from "@hooks/useToast";

type DeleteLessonAndModulePayload = {
  data: Lessons | CourseModule.Module;
  type: "lesson" | "module";
};

const DeleteLessonAndModuleModal = () => {
  const toast = useToast();

  const [deleteObject, setDeleteObject] =
    useState<DeleteLessonAndModulePayload | null>(null);

  const deleteModule = useCourseStore((state) => state.deleteModule);
  const removeLesson = useCourseStore((state) => state.removeLessonBy);

  const { value: open, toggle } = useToggle();

  const handlerOpen = useCallback((data: DeleteLessonAndModulePayload) => {
    setDeleteObject(data);
    toggle(true)();
  }, []);

  const handlerClose = useCallback(() => {
    setDeleteObject(null);
    toggle(false)();
  }, []);

  const handlerConfirm = useCallback(async () => {
    try {
      if (deleteObject?.type === "lesson") {
        await removeLesson(deleteObject.data as Lessons);
        toast({
          message: `Lesson ${deleteObject.data.title} Removed!`,
          type: "success",
          title: `Removed Lessons`,
        });
      }
      if (deleteObject?.type === "module") {
        await deleteModule(deleteObject.data.id);
        toast({
          message: `Module ${deleteObject.data.title} Removed!`,
          type: "success",
          title: `Removed Module`,
        });
      }
    } catch (error) {
      useHandlerError(error);
    } finally {
      handlerClose();
    }
  }, [deleteObject]);

  useEffect(() => {
    return useEventListener.onEvent(
      "open-delete-lesson-or-module",
      handlerOpen
    );
  }, []);
  return (
    <SimpleModal
      open={open}
      aria-labelledby="modal-delete-lesson-module"
      aria-describedby="modal-delete-lesson-module"
    >
      <Box minWidth={"500px"} bgcolor={"#061235"} p={4} borderRadius={4}>
        <Container>
          <Typography
            color={"#fff"}
            fontSize={"1.625rem"}
            lineHeight="2rem"
            fontWeight={600}
          >
            {deleteObject?.type === "lesson"
              ? "Delete Lesson"
              : "Delete Module"}
          </Typography>

          <Stack spacing={4} mt={3}>
            <Typography
              color={"#fff"}
              fontSize={"1.2rem"}
              fontWeight={600}
              lineHeight="2rem"
              maxWidth={"50ch"}
            >
              {deleteObject?.type === "lesson"
                ? `By deleting this lesson, you will also be deleting all blocks. 
                This action cannot be undone! Do you want to proceed?`
                : `By deleting this module, you will also be deleting all the lessons associated with this module. 
              This action cannot be undone! Do you want to proceed?`}
            </Typography>

            <Box display={"flex"} justifyContent="end" gap={4}>
              <Button
                variant="contained"
                color="editor"
                sx={{ px: 4 }}
                onClick={handlerConfirm}
              >
                Delete
              </Button>
              <Button
                variant="outlined"
                color="editor"
                sx={{ px: 4 }}
                onClick={handlerClose}
              >
                Cancel
              </Button>
            </Box>
          </Stack>
        </Container>
      </Box>
    </SimpleModal>
  );
};

export { DeleteLessonAndModuleModal };
