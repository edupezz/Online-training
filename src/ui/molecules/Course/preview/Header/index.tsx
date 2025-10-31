import { Stack, Box, Typography, Button } from "@mui/material";
import { useLearnerCourseStore } from "@stores/useLearnerCourseStore";
interface CoursePreviewHeaderProps {
  handleStartCourse: () => void;
}

const CoursePreviewHeader = ({
  handleStartCourse,
}: CoursePreviewHeaderProps) => {
  const course = useLearnerCourseStore((state) => state.course);
  const courseProgress = useLearnerCourseStore((state) => state.courseProgress);

  const totalOfLesson = useLearnerCourseStore((state) => state.lessons.size);

  if (!course) return null;

  return (
    <Stack
      component={"header"}
      direction={{ md: "column", lg: "row" }}
      bgcolor={"#0B1435"}
    >
      <Box
        component={"img"}
        src={
          course.banner
            ? `${import.meta.env.VITE_API_MEDIA}/media/${course.banner.id}/view`
            : course.banner_url
        }
        maxWidth={{ lg: "694px" }}
        width={"100%"}
        maxHeight={{ xs: "224px", sm: "540px" }}
        height={{ xs: "224px", sm: "448px" }}
        sx={{ objectFit: "cover", objectPosition: "center" }}
      />
      <Box
        px={{ sm: 2.5, md: 9.875 }}
        py={{ xs: 3, lg: 0 }}
        display="flex"
        flexDirection={"column"}
        justifyContent={"center"}
        alignItems="center"
        height={{ lg: "448px" }}
      >
        <Stack alignItems="start" spacing={{ xs: 1.5, md: 2.5 }}>
          <Typography
            component={"h1"}
            color="#fff"
            fontWeight={700}
            fontSize={{
              xs: "1.5rem",
              lg: `${course.title?.length < 40 ? 4 : 2.5}rem`,
            }}
            maxWidth={{ md: "642px", lg: "80%" }}
          >
            {course.title}
          </Typography>
          <Typography
            component={"h2"}
            color="#6473A9"
            fontSize={{ xs: "1rem", md: "1.6rem" }}
          >
            {course.modules.length} Modules, {totalOfLesson} lessons
          </Typography>
          <Button
            onClick={handleStartCourse}
            variant="contained"
            color="secondary"
            sx={{
              px: 3,
              py: 1,
              borderRadius: 10,
              fontWeight: 600,
              fontSize: { sx: "11px", md: "1.0625rem" },
            }}
          >
            {courseProgress < 1 ? "Start course" : "Continue Course"}
          </Button>
        </Stack>
      </Box>
    </Stack>
  );
};

export { CoursePreviewHeader };
