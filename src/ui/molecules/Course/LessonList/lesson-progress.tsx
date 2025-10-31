import { Box, CircularProgress, Tooltip } from "@mui/material";
import { useLearnerCourseStore } from "@stores/useLearnerCourseStore";

const LessonProgress = ({ lessonId }: { lessonId: number }) => {
  const lesson = useLearnerCourseStore((state) => state.lessons.get(lessonId));
  if (!lesson) return <></>;

  return (
    <Tooltip title={`Progress in ${lesson.progress ?? 0}`}>
      <Box position={"relative"}>
        <CircularProgress
          value={100}
          variant="determinate"
          sx={{
            borderRadius: 10,
            color: "#0000005d",
          }}
          thickness={6}
          size={"24px"}
        />
        <CircularProgress
          value={lesson.progress ?? 0}
          variant="determinate"
          sx={{
            borderRadius: 10,
            color: "#F2BE2B",
            position: "absolute",
            left: 0,
          }}
          thickness={6}
          size={"24px"}
        />
      </Box>
    </Tooltip>
  );
};

export { LessonProgress };
