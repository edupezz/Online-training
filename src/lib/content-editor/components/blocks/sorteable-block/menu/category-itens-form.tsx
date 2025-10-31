import { TitleInput } from "@lib/content-editor/components/title-input";
import { ContentSections } from "@models/Course/ContentSections";
import { IconButton, ListItem, ListItemText } from "@mui/material";
import { TrashIcon } from "@ui/icons/block-icons/trash.icon";

type CategoryItensFormProps = {
  item: ContentSections.SortingItem;
  onUpdate: (title: string) => void;
  onRemove: () => void;
};

const CategoryItensForm = ({
  item,
  onUpdate,
  onRemove,
}: CategoryItensFormProps) => {
  return (
    <ListItem
      sx={{
        border: "1px solid #495A8B",
        borderRadius: 2,
      }}
      secondaryAction={
        <IconButton
          onClick={onRemove}
          sx={{
            color: "#AC6E8E",
            ":hover": {
              color: "#cf4f53",
            },
          }}
        >
          <TrashIcon />
        </IconButton>
      }
    >
      <ListItemText
        primary={
          <TitleInput
            onChange={onUpdate}
            title={item.description ?? ""}
            inputWrapperStyles={{
              width: "100%",
              color: "#000",
              border: "none",
            }}
            placeholder={"title"}
          />
        }
      />
    </ListItem>
  );
};

export { CategoryItensForm };
