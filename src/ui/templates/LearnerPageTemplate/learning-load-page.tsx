import { Box, Stack } from "@mui/system";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { ReactNode } from "react";

type LearningLoadPageProps = {
  header: ReactNode | ReactNode[];
  content?: ReactNode | ReactNode[];
};
const LearningLoadPage = ({ header, content }: LearningLoadPageProps) => {
  return (
    <Box
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
      bgcolor={"#061235"}
      color="#fff"
      width={"100vw"}
      height="100vh"
    >
      <Stack spacing={3}>
        {header}
        {content}
        <LoadingBox size={64} />
      </Stack>
    </Box>
  );
};

export { LearningLoadPage };
