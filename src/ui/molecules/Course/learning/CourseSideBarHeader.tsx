import { Box, Typography } from "@mui/material";
import { Stack } from "@mui/system";
import { CourseProgress } from "./course-progress";
import { useLearnerCourseStore } from "@stores/useLearnerCourseStore";

const CourseSideBarHeader = () => {
  const course = useLearnerCourseStore((state) => state.course);
  const totalOfLesson = useLearnerCourseStore((state) => state.lessons.size);

  if (!course) return null;
  return (
    <Box
      minHeight={"270px"}
      height={"330px"}
      position="relative"
      bgcolor={"#0B1435"}
      sx={{
        isolation: "isolate",
      }}
    >
      <Box
        component={"img"}
        src={
          course.banner
            ? `${import.meta.env.VITE_API_MEDIA}/media/${course.banner.id}/view`
            : course.banner_url
        }
        position="absolute"
        width={"100%"}
        height={"100%"}
        maxHeight={"100%"}
        sx={{
          inset: 0,
          opacity: 0.3,
          zIndex: "-1",
        }}
      />
      <Stack maxWidth={"245px"} spacing="36px" pt="14px" px="26px">
        <Stack spacing={1}>
          <Typography
            component="h1"
            color="#fff"
            fontSize={course.title.length > 35 ? "1.1rem" : "1.875rem"}
            fontWeight={700}
            lineHeight={"2.25rem"}
          >
            {course.title}
          </Typography>
          <Typography
            component="h2"
            color="#fff"
            fontSize={"1.0625rem"}
            lineHeight={"1.25rem"}
          >
            {course.modules.length} Modules, {totalOfLesson} lessons
          </Typography>
        </Stack>
        <CourseProgress />
      </Stack>
    </Box>
  );
};

export { CourseSideBarHeader };
