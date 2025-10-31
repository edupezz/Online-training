import { CircularProgress, Paper, Slide, Typography } from "@mui/material";
import { Stack } from "@mui/system";

const CheckMatchSaveScreen = () => {
  return (
    <Slide direction="left" in={true}>
      <Paper
        elevation={4}
        sx={{ p: 8, maxWidth: "800px", mx: "auto" }}
        component="section"
      >
        <Stack
          direction={"row"}
          justifyContent={"center"}
          spacing={4}
          alignItems={"center"}
          color={"#0b1435"}
          p={16}
        >
          <Typography
            color={"currentColor"}
            fontSize={"2rem"}
            textAlign={"center"}
          >
            Saving Answers
          </Typography>
          <CircularProgress
            sx={{ color: "currentColor" }}
            size={50}
            thickness={3}
            variant="indeterminate"
          />
        </Stack>
      </Paper>
    </Slide>
  );
};

export { CheckMatchSaveScreen };
