import { useUserQuery } from "@hooks/query/useUserQuery";
import { Icon, Stack, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { Logo } from "@ui/icons/Logo";
import { ErrorPage } from "./ErrorPage";
import { LearnerPage } from "./LearningPage";
import { LearningLoadPage } from "./learning-load-page";
import { useLayoutEffect } from "react";
import { useLearnerStore } from "@stores/useLearnerStore";

const LearnerPageTemplate = () => {
  const { data: user, error, isLoading } = useUserQuery({});
  const setUser = useLearnerStore((state) => state.setUser);
  useLayoutEffect(() => {
    if (user) setUser(user);
  }, [user]);
  if (error)
    return (
      <ErrorPage
        action={() => window.location.replace(import.meta.env.VITE_LERN_PORTAL)}
        error={new Error("User Not Authenticaded")}
        timerLabel="Redirect to Learn Center in"
      />
    );
  if (isLoading)
    return (
      <>
        <LearningLoadPage
          header={
            <Stack
              direction={"row"}
              spacing={2}
              justifyContent={"center"}
              alignItems="center"
            >
              <Typography
                component={"h1"}
                fontWeight={600}
                fontSize={"4rem"}
                textAlign="center"
                color={"#fff"}
                textTransform={"capitalize"}
                letterSpacing={5}
                display={"flex"}
                alignItems={"center"}
              >
                {"KE"}
                <Icon
                  sx={{
                    height: "2em",
                    ">svg": {
                      width: "100%",
                      height: "100%",
                    },
                  }}
                >
                  <Logo />
                </Icon>
                {"RUS"}
              </Typography>
            </Stack>
          }
        />
      </>
    );

  return (
    <Box bgcolor="#fff">
      <LearnerPage user={user} />
    </Box>
  );
};

export default LearnerPageTemplate;
