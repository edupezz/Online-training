import { Box, Divider, Stack, Typography, Container } from "@mui/material";
import { SortingActivityBlockContextProvider } from "./sorteable-block.provider";
import { SorteableBlockItensListMenu } from "./sorteable-block-list-itens.menu";

const SorteableBlockMenu = ({ id }: { id: string }) => {
  return (
    <SortingActivityBlockContextProvider id={id}>
      <Box width="100%" minWidth={"600px"}>
        <Container>
          <Stack color={"#fff"} spacing={2} px={2}>
            <Typography color={"#fff"}>Edit Sorting Activity</Typography>
            <Divider sx={{ borderColor: "#495A8B" }} />
            <SorteableBlockItensListMenu />
          </Stack>
        </Container>
      </Box>
    </SortingActivityBlockContextProvider>
  );
};

export { SorteableBlockMenu as default };
