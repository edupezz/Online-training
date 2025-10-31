import { Box, Divider, Stack, Typography } from "@mui/material";
import { Container } from "@mui/system";
import { FlashCardsProvider } from "@lib/content-editor/context/blocks/flash-cards-context";
import { FlashCardsList } from "../../flash-cards-menu/flash-card-list";

const FlashCardsStackMenu = ({ id }: { id: string }) => {
  return (
    <FlashCardsProvider id={id}>
      <Box width="100%" minWidth={"500px"}>
        <Container>
          <Stack color={"#fff"} spacing={2} px={2}>
            <Typography color={"#fff"}>Edit Flashcard Stack</Typography>
            <Divider sx={{ borderColor: "#495A8B" }} />
            <FlashCardsList />
          </Stack>
        </Container>
      </Box>
    </FlashCardsProvider>
  );
};

export default FlashCardsStackMenu;
