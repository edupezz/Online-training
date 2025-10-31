import { Button, CircularProgress, Container } from "@mui/material";
import { ContentSections } from "@models/Course/ContentSections";
import { Box } from "@mui/system";
import { useCallback, useRef } from "react";
import { useLearnerCourseStore } from "@stores/useLearnerCourseStore";
import { useHandlerError } from "@utils/useHadlerError";
import { useToggle } from "@hooks/useToggle";
import { useToast } from "@hooks/useToast";
import { Lessons } from "@models/Lessons";
import { WithProgress } from "@models/Type-Utils";
import { useNavigate } from "react-router-dom";
import { useLessonAction } from "@hooks/lessons/useLessonActions";

type DividerContinueProps = {
  editable?: boolean;
  block?: ContentSections.Section;
  data: Partial<ContentSections.DividerContinue["data"]>;
  enableProgress?: boolean;
};

const DividerContinue = ({
  data,
  enableProgress = false,
  block,
}: DividerContinueProps) => {
  const { finishLesson } = useLessonAction();
  const currentLesson = useLearnerCourseStore((state) =>
    state.lessons.get(state.currentLesson?.id ?? 0)
  );

  const nextLesson = useLearnerCourseStore((state) =>
    currentLesson
      ? state.getNextLesson(currentLesson as WithProgress<Lessons>)
      : null
  );

  const isDone = useRef(block?.done ?? false);

  const toast = useToast();
  const navigate = enableProgress ? useNavigate() : false;

  const { value: isSubmitting, simpleToggle } = useToggle(false);

  const naviagateToNextLesson = useCallback(() => {
    if (!navigate || !currentLesson) return;
    if (!nextLesson) {
      toast({
        title: "Well done!",
        message: "All lessons have been completed",
        type: "success",
      });
      navigate(`/learning/${currentLesson.course_id}`, {
        replace: true,
        preventScrollReset: false,
      });
      return;
    }
    navigate(`../${nextLesson.id}`, {
      replace: true,
    });
  }, [nextLesson, currentLesson]);

  const handlerSubmit = useCallback(async () => {
    if (!enableProgress || !currentLesson || !block) return;
    if (isDone.current) {
      setTimeout(naviagateToNextLesson, 500);
      return;
    }
    simpleToggle();
    try {
      await finishLesson(block, currentLesson);
      toast({
        title: "Lesson completed!",
        type: "success",
      });

      isDone.current = true;
      naviagateToNextLesson();
    } catch (error) {
      useHandlerError(error);
    } finally {
      simpleToggle();
    }
  }, [enableProgress, currentLesson, block, naviagateToNextLesson]);

  const buttonText = !enableProgress
    ? data.button?.label
    : isSubmitting
    ? "Validating your progress"
    : !nextLesson
    ? "Finish Course"
    : data.button?.label;

  return (
    <Box
      bgcolor={data?.styles?.background_color}
      pt={data?.styles?.padding_top ? `${data?.styles.padding_top}px` : 4}
      pb={data?.styles?.padding_bottom ? `${data?.styles.padding_bottom}px` : 4}
    >
      <Container>
        <Box
          display={"flex"}
          justifyContent={"center"}
          flexDirection={"row"}
          alignItems={"center"}
          width={"100%"}
        >
          <Button
            variant="contained"
            LinkComponent={"a"}
            sx={{
              bgcolor: data?.button?.background ?? "#000",
              color: data?.button?.color ?? "#fff",
              px: 4,
              py: 2,
              mx: 4,
              fontSize: "1.2rem",
              ":hover": {
                bgcolor: "#000",
                color: "#F2BE2B",
              },
            }}
            fullWidth
            onClick={handlerSubmit}
            disabled={isSubmitting}
            endIcon={
              isSubmitting ? (
                <CircularProgress
                  sx={{ color: "currentColor" }}
                  size={25}
                  thickness={3}
                  variant="indeterminate"
                />
              ) : (
                <></>
              )
            }
          >
            {buttonText}
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export { DividerContinue };
