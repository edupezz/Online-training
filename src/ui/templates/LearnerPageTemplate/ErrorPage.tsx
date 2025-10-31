import { useTimeout } from "@hooks/useTimeout";
import { Box, Fade, Typography } from "@mui/material";
import { Stack } from "@mui/system";

export const ErrorPage = ({
  error,
  timeout = 3 * 1e3,
  timerLabel,
  action,
}: {
  error: Error;
  action: () => void;
  timeout?: number;
  timerLabel?: string;
}) => {
  const time = useTimeout(action, timeout);
  return (
    <Fade in={true} timeout={400}>
      <Box
        display={"flex"}
        width={"100vw"}
        height="100vh"
        justifyContent={"center"}
        alignItems="center"
        bgcolor={"#F2BE2B"}
        color="#061235"
      >
        <Stack spacing={2}>
          <Typography
            component={"h1"}
            fontWeight={600}
            fontSize={"3rem"}
            textAlign="center"
          >
            {error ? (error as Error).message : "Error on get course"}
          </Typography>

          <Typography
            component={"h1"}
            fontWeight={600}
            fontSize={"3rem"}
            textAlign="center"
          >
            {`${timerLabel ?? "Redirecting in"} ${time}`}
          </Typography>
        </Stack>
      </Box>
    </Fade>
  );
};
