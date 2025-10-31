import { Breadcrumbs, Typography } from "@mui/material";
import { useCourseStore } from "@stores/course";
import { useLessonStore } from "@stores/lesson";

const BreadcrumbEditor = () => {
  const courseTile = useCourseStore((state) => state.course?.title);
  const lessonTitle = useLessonStore((state) => state.lesson?.title);

  return (
    <Breadcrumbs aria-label="breadcrumb">
      <Typography>Course</Typography>
      {courseTile && <Typography color="text.primary">{courseTile}</Typography>}
      {lessonTitle && (
        <Typography color="text.primary">{lessonTitle}</Typography>
      )}
    </Breadcrumbs>
  );
};

export { BreadcrumbEditor };
