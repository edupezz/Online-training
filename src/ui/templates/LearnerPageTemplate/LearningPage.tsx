import { useCourseQuery } from "@hooks/query/useCourseQuery";
import { AdminUser } from "@models/AdminUser";
import { Slide, Stack, Typography } from "@mui/material";
import { useLearnerCourseStore } from "@stores/useLearnerCourseStore";
import { useEffect } from "react";
import { useOutlet, useParams } from "react-router-dom";
import { LearningLoadPage } from "./learning-load-page";
import { ErrorPage } from "./ErrorPage";

type LearnerPageProps = {
  user?: AdminUser;
};
const LearnerPage = ({ user }: LearnerPageProps) => {
  const outlet = useOutlet();

  const { id } = useParams();

  const {
    data: course,
    isLoading,
    error,
  } = useCourseQuery({
    id: Number(id),
    options: {
      enabled: !!user,
      refetchOnWindowFocus: true,
      refetchInterval: 0,
    },
  });

  const setCourse = useLearnerCourseStore((state) => state.setCourse);
  useEffect(() => course && setCourse(course), [course]);

  if (error)
    return (
      <ErrorPage
        action={() => window.location.replace(import.meta.env.VITE_LERN_PORTAL)}
        error={new Error("Error on get course")}
        timerLabel="Redirect to Learn Center in"
      />
    );

  if (isLoading)
    return (
      <LearningLoadPage
        header={
          <Typography
            component={"h1"}
            fontWeight={600}
            fontSize={"3rem"}
            textAlign="center"
            color={"currentcolor"}
          >
            {`Welcome ${user?.last_name} !`}
          </Typography>
        }
      />
    );

  return (
    <Slide direction="right" in={true} timeout={800}>
      <Stack spacing={2}>{outlet}</Stack>
    </Slide>
  );
};

export { LearnerPage };
