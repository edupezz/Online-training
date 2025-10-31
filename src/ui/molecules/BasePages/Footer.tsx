import { Box } from "@mui/material";

const BasePagesFooter = () => {
  return (
    <Box justifySelf="end" mt="auto" px={2} pt={2}>
      <Box
        display={"flex"}
        justifyContent="space-between"
        borderTop={"1px solid #E7E3E5"}
        fontWeight={500}
        px={2}
        py={2}
      >
        <Box>Powered by Keirus</Box>
        <Box>Privacy | Terms</Box>
      </Box>
    </Box>
  );
};

export { BasePagesFooter };
