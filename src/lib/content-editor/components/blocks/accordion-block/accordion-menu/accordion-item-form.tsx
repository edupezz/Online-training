import useMediaSelector from "@hooks/useMediaSelector";
import { useToggle } from "@hooks/useToggle";
import { TitleInput } from "@lib/content-editor/components/title-input";
import { ImageSelector } from "@lib/content-editor/components/image-selector";
import { ContentSections } from "@models/Course/ContentSections";
import { Media } from "@models/Media";
import { Delete, ExpandLess, ExpandMore, Remove } from "@mui/icons-material";
import {
  Collapse,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import { useHandlerError } from "@utils/useHadlerError";
import { useCallback } from "react";
import { useCourseStore } from "@stores/course";

type AccordionItemData = ContentSections.AccordionItem;
type AccordIonItemFormProps = {
  blockId: string | number;
  item: AccordionItemData;
  index: number;
  onUpdate: (key: string, content: any) => void;
  onRemove: (index: number) => void;
};

const AccordionItemForm = ({
  blockId,
  index,
  item,
  onUpdate,
  onRemove,
}: AccordIonItemFormProps) => {
  const { value: open, toggle } = useToggle();
  const courseId = useCourseStore((state) => state.course?.id);

  const { attachMedia, detachMedia } = useMediaSelector({
    id: isNaN(Number(blockId)) ? courseId : blockId,
    type: isNaN(Number(blockId)) ? "COURSE" : "BLOCK",
  });

  const handlerUpdateField = useCallback(
    (field: keyof ContentSections.AccordionItem) =>
      (value: ContentSections.AccordionItem[typeof field]) => {
        onUpdate(`items.${index}.${field}`, value);
      },
    []
  );
  const handlerRemove = async () => {
    item.media && (await detachMedia(item.media!));
    onRemove(index);
  };
  const handlerSelectMedia = useCallback(
    async (media: Media.MediaFile) => {
      try {
        await attachMedia(media);
        handlerUpdateField("media")(media);
      } catch (error) {
        useHandlerError(error);
      }
    },
    [item]
  );
  const handlerRemoveMedia = useCallback(async (media: Media.MediaFile) => {
    try {
      await detachMedia(media);
      handlerUpdateField("media")(undefined);
    } catch (error) {
      useHandlerError(error);
    }
  }, []);

  return (
    <List disablePadding>
      <ListItem
        secondaryAction={
          <IconButton color="error" onClick={handlerRemove}>
            <Delete />
          </IconButton>
        }
      >
        <ListItemText
          primary={
            <Typography
              color={"inherit"}
              fontWeight={600}
              fontSize="0.875rem"
            >{`Item ${index + 1}`}</Typography>
          }
          secondary={
            <Typography color={"inherit"} fontSize="0.875rem">
              {item.title}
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
        <ListItem>
          <TitleInput
            label="Title"
            title={item.title}
            onChange={handlerUpdateField("title")}
            placeholder="Enter a choice value here..."
          />
        </ListItem>

        <ListItem
          secondaryAction={
            item.media ? (
              <IconButton
                color="error"
                onClick={() => {
                  handlerRemoveMedia(item.media!);
                }}
              >
                <Remove />
              </IconButton>
            ) : (
              <></>
            )
          }
        >
          <ListItemText
            primary={
              <Typography color={(theme) => theme.palette.editor_text.main}>
                {"Image Centered"}
              </Typography>
            }
          />
        </ListItem>
        <ListItem>
          <ImageSelector media={item.media} onSelect={handlerSelectMedia} />
        </ListItem>
      </Collapse>
    </List>
  );
};
export { AccordionItemForm };
