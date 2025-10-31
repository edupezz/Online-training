import { Box, CircularProgress, CircularProgressProps } from "@mui/material";
import { BoxProps } from "@mui/system";

interface LoadingBoxProps extends BoxProps {
  circularProgressStyles?: CircularProgressProps;
  size?: number;
}
const LoadingBox = ({
  size,
  circularProgressStyles,
  ...rest
}: LoadingBoxProps) => {
  return (
    <Box
      display={"flex"}
      width={"100%"}
      height="100%"
      justifyContent="center"
      alignItems={"center"}
      {...rest}
    >
      <CircularProgress
        sx={{ color: "#F1BF24" }}
        size={size ?? 200}
        thickness={1}
        variant="indeterminate"
        {...circularProgressStyles}
      />
    </Box>
  );
};

export { LoadingBox };
