import { LinearProgress, Stack, Typography } from "@mui/material";
import { useLearnerCourseStore } from "@stores/useLearnerCourseStore";

const CourseProgress = () => {
  const progress = useLearnerCourseStore((state) => state.courseProgress);

  return (
    <Stack spacing="15px">
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: "1rem",
          borderRadius: 10,
          bgcolor: "#fff",
          ".MuiLinearProgress-bar": {
            bgcolor: "#F2BE2B",
          },
        }}
      />
      <Typography color="#fff">{progress}% completed</Typography>
    </Stack>
  );
};

export { CourseProgress };
