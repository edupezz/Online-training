import { Close, Done } from "@mui/icons-material";
import { Box, Stack, Typography } from "@mui/material";

const QuestionReponseTag = ({ isRight }: { isRight: boolean }) =>
  isRight ? (
    <Stack
      spacing={1}
      mx="auto"
      justifyContent={"center"}
      alignItems="center"
      flexDirection={"column"}
      mt={2}
    >
      <Box
        display={"flex"}
        p={1}
        border={"2px solid "}
        width="fit-content"
        borderRadius={200}
        borderColor="#72CFCF"
      >
        <Done fontSize="large" sx={{ color: "#72CFCF" }} />
      </Box>
      <Typography fontSize="large" fontWeight={600}>
        Correct
      </Typography>
    </Stack>
  ) : (
    <Stack
      spacing={1}
      mx="auto"
      justifyContent={"center"}
      alignItems="center"
      flexDirection={"column"}
    >
      <Box
        display={"flex"}
        p={1}
        border={"2px solid "}
        width="fit-content"
        borderRadius={200}
      >
        <Close fontSize="large" />
      </Box>
      <Typography fontSize="large" fontWeight={600}>
        Incorrect
      </Typography>
    </Stack>
  );
export { QuestionReponseTag };
