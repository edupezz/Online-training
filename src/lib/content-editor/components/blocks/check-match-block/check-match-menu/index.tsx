import { Container, Divider, List, Stack, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { QuestionsList } from "./questions";
import { CheckMatchContenxtProvider } from "@lib/content-editor/context/blocks/check-match-contenxt";
import { TabsMenu } from "./menu-tabs";

type CheckMatchMenuProps = {
  id: string;
};
const CheckMatchMenu = ({ id }: CheckMatchMenuProps) => {
  return (
    <CheckMatchContenxtProvider id={id}>
      <Box color={"#fff"} width="500px" bgcolor={"#0B1435"} py={2}>
        <Container>
          <Stack spacing={2}>
            <Typography color={(theme) => theme.palette.editor_text.main}>
              Edit Check Match
            </Typography>
            <Divider
              sx={{
                borderColor: "rgba(93, 95, 109, 0.4)",
              }}
            />
            <TabsMenu />
          </Stack>
        </Container>
      </Box>
    </CheckMatchContenxtProvider>
  );
};

export default CheckMatchMenu;
