import { List, ListItem, ListItemButton, Typography } from "@mui/material";
import { FlashCardItemForm } from "./flash-card-item-form";
import { Add } from "@mui/icons-material";
import { useFlashCards } from "@lib/content-editor/context/blocks/flash-cards-context";

const FlashCardsList = () => {
  const { data, addCard } = useFlashCards();
  return (
    <List>
      {data?.cards?.map((card, index) => (
        <FlashCardItemForm card={card} key={`card.${index}`} index={index} />
      ))}
      <ListItem>
        <ListItemButton onClick={addCard}>
          <Typography
            display={"flex"}
            justifyContent="center"
            alignItems={"center"}
            width={"100%"}
            py={1}
            color={(theme) => theme.palette.editor.main}
            gap={2}
            fontWeight={600}
            fontSize="1.4rem"
          >
            <Add />
            New Card
          </Typography>
        </ListItemButton>
      </ListItem>
    </List>
  );
};

export { FlashCardsList };
