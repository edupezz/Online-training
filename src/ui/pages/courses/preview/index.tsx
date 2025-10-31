import { Stack, Box, Container } from "@mui/material";
import { CoursePreviewHeader } from "@ui/molecules/Course/preview/Header";
import LessonList from "@ui/molecules/Course/LessonList";
import { ModuleList } from "@ui/molecules/Course/ModuleList";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { blockFactory } from "@factorys/Element/BlockFactory";
import { useLearnerCourseStore } from "@stores/useLearnerCourseStore";
import { FadeInObservable } from "@ui/molecules/FadeInObservable";

const CoursePreview = () => {
  const course = useLearnerCourseStore((state) => state.course)!;

  const navigate = useNavigate();

  const handleStartCourse = useCallback(() => {
    if (!!course?.lessons?.length) {
      navigate(`../../learning/${course.id}/lessons/${course?.lessons[0].id}`);
    }
  }, [course]);

  if (course === null) {
    return <></>;
  }
  return (
    <Box component={"main"} pb={"30vh"}>
      <CoursePreviewHeader handleStartCourse={handleStartCourse} />

      <Stack
        spacing={{ xs: 3, md: 6.25 }}
        mt={{ xs: 3, md: 8.75 }}
        mx={"auto"}
        px={{ xs: 4, md: 0 }}
      >
        {course?.content?.blocks && blockFactory(course.content.blocks, false)}

        <Box>
          <Container>
            <Stack
              spacing={{ xs: 3, md: 6.25 }}
              mt={{ xs: 3, sm: 3, md: 4.375 }}
              mx={"auto"}
            >
              {course.lessons && (
                <FadeInObservable>
                  <LessonList lessons={course.lessons} />
                </FadeInObservable>
              )}
              {course.modules && (
                <FadeInObservable>
                  <ModuleList />
                </FadeInObservable>
              )}
            </Stack>
          </Container>
        </Box>
      </Stack>
    </Box>
  );
};

export { CoursePreview };
