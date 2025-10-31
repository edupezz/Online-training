import { blockFactory } from "@factorys/Element/BlockFactory";
import { useLessonQuery } from "@hooks/query/useLessonQuery";
import { Lessons } from "@models/Lessons";
import { Typography, Fade } from "@mui/material";
import { Box, Stack } from "@mui/system";
import { useLearnerCourseStore } from "@stores/useLearnerCourseStore";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { CourseHeader } from "@ui/molecules/Course/learning/CourseHeader";
import { ObservableBox } from "@ui/molecules/ObservableBox";
import { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";

const LessonContent = () => {
  const lessonCount = useLearnerCourseStore((state) => state.getLessonsCount());

  const setCurrentLesson = useLearnerCourseStore(
    (state) => state.setCurrentLesson
  );

  const { lessonId } = useParams();
  const { isLoading, error, data, isFetching } = useLessonQuery({
    id: Number(lessonId),
  });

  useEffect(() => {
    setCurrentLesson(data?.data as Lessons);
  }, [data]);

  if (isLoading || isFetching) {
    return (
      <Box
        display={"flex"}
        width={"100vw"}
        height="100vh"
        justifyContent={"center"}
        alignItems="center"
      >
        <LoadingBox />
      </Box>
    );
  }

  if (!data?.data) {
    return (
      <Box
        display={"flex"}
        width={"100vw"}
        height="100vh"
        justifyContent={"center"}
        alignItems="center"
        bgcolor={"#F2BE2B"}
        color="#061235"
      >
        <Typography
          component={"h1"}
          fontWeight={600}
          fontSize={"3rem"}
          textAlign="center"
        >
          {error ? (error as Error).message : "Error on get Lesson"}
        </Typography>
      </Box>
    );
  }

  return (
    <ObservableBox>
      <Stack
        component={"section"}
        flexBasis="100%"
        spacing={{ xs: 7.5, sm: 7.5, md: 15 }}
        maxWidth={"100%"}
        sx={{ overflowY: "auto", overflowX: "hidden" }}
        pt={8}
        pb={"300px"}
      >
        <Fade in={true}>
          <Box>
            <CourseHeader
              title={data.data.title}
              toDo={lessonCount.todo}
              done={lessonCount.done}
            />
          </Box>
        </Fade>
        {data.data.blocks.length > 0 && blockFactory(data.data.blocks, true)}
      </Stack>
    </ObservableBox>
  );
};

export { LessonContent };
