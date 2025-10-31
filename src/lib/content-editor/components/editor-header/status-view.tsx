import { Box, CircularProgress, Typography } from "@mui/material";
import { useCourseStore } from "@stores/course";

const StatusView = () => {
  const isSaving = useCourseStore((state) => state.isSaving);

  return (
    <Box
      display="flex"
      flex={1}
      justifyContent={"center"}
      flexGrow={1}
      alignItems={"center"}
    >
      {isSaving && (
        <Typography
          display={"flex"}
          alignItems={"center"}
          gap={2}
          color="#72CFCF"
          fontWeight={600}
          fontSize="1.4rem"
        >
          <CircularProgress sx={{ color: "#72CFCF" }} thickness={4} size={20} />
          Saving
        </Typography>
      )}
    </Box>
  );
};

export { StatusView };
