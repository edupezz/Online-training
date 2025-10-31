import { Close, Done, Refresh } from "@mui/icons-material";
import {
  Button,
  CircularProgress,
  Paper,
  Slide,
  Typography,
} from "@mui/material";
import { Box, Stack } from "@mui/system";

interface QuizScoreProsp {
  passing_score: number;
  score: number;
  onReplay: () => void;
  canRetry?: boolean;
}
const QuizScore = ({
  passing_score,
  score,
  onReplay,
  canRetry,
}: QuizScoreProsp) => {
  return (
    <Slide direction="left" in={true}>
      <Paper
        elevation={4}
        sx={{ mb: 4, p: 4, py: 8, maxWidth: "800px", mx: "auto" }}
        component="section"
      >
        <Stack spacing={2} alignItems="center">
          <Box
            alignItems="center"
            position={"relative"}
            width="fit-content"
            mx={"auto"}
          >
            <Box
              display={"flex"}
              justifyContent={"center"}
              position={"absolute"}
              width="100%"
              sx={{ inset: 0, mx: "auto" }}
              alignItems="center"
              flexDirection={"column"}
            >
              <Stack spacing={1} alignItems="center">
                <Typography fontWeight={400}>Your score {score}%</Typography>
                {score >= passing_score ? (
                  <Done fontSize="large" sx={{ color: "#72CFCF" }} />
                ) : (
                  <Close fontSize="large" />
                )}
              </Stack>
            </Box>
            <CircularProgress
              thickness={1.4}
              variant="determinate"
              value={score}
              size={200}
              sx={{
                color: score >= passing_score ? "#72CFCF" : "#000",
                rotate: "180deg",
                "circle.MuiCircularProgress-circle": {
                  strokeLinecap: "round",
                },
              }}
            />
          </Box>
          <Typography component={"h2"} fontWeight={400}>
            Minimum passing score is
            <Typography component={"span"} mr={"1rem"} fontWeight={600}>
              {" " + passing_score}%
            </Typography>
          </Typography>
          {canRetry && (
            <Button
              endIcon={<Refresh />}
              size="small"
              sx={{ fontSize: "medium", px: 2, py: 1, borderRadius: 2 }}
              onClick={onReplay}
            >
              Replay
            </Button>
          )}
        </Stack>
      </Paper>
    </Slide>
  );
};

export { QuizScore };
