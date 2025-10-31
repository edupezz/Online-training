import { useToggle } from "@hooks/useToggle";
import { useFlashCards } from "@lib/content-editor/context/blocks/flash-cards-context";
import { ContentSections } from "@models/Course/ContentSections";
import { Delete, ExpandLess, ExpandMore } from "@mui/icons-material";
import {
  Collapse,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import { FlashCardsSideForm } from "./card-side.form";

type FlashCardItemFormProps = {
  card: Partial<ContentSections.FlashCard>;
  index: number;
};

const FlashCardItemForm = ({ card, index }: FlashCardItemFormProps) => {
  const { removeCard } = useFlashCards();

  const { value: open, toggle } = useToggle();

  if (!card) return null;
  return (
    <List>
      <ListItem
        secondaryAction={
          <IconButton onClick={removeCard(index)} color="error">
            <Delete />
          </IconButton>
        }
      >
        <ListItemText
          primary={
            <Typography color={(theme) => theme.palette.editor_text.main}>
              {`Card ${index + 1}`}
            </Typography>
          }
        />
        <ListItemIcon>
          <IconButton sx={{ color: "#fff" }} onClick={toggle()}>
            {open ? <ExpandLess /> : <ExpandMore />}
          </IconButton>
        </ListItemIcon>
      </ListItem>
      <Collapse in={open}>
        <List sx={{ borderLeft: "4px solid #F2BE2B" }}>
          <FlashCardsSideForm side="front" data={card?.front} index={index} />
          <FlashCardsSideForm side="back" data={card?.back} index={index} />
        </List>
      </Collapse>
    </List>
  );
};

export { FlashCardItemForm };
