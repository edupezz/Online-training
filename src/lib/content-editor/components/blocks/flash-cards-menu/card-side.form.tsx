import { ImageSelector } from "@lib/content-editor/components/image-selector";
import { SelectDebounced } from "@lib/content-editor/components/select-debounced";
import { TitleInput } from "@lib/content-editor/components/title-input";
import { useFlashCards } from "@lib/content-editor/context/blocks/flash-cards-context";
import { ContentSections } from "@models/Course/ContentSections";
import { Add, Remove } from "@mui/icons-material";
import { IconButton, ListItem, ListItemText, Typography } from "@mui/material";

type FlashCardsSideFormProps = {
  lable?: string;
  data?: Partial<ContentSections.FlashCardContent>;
  index: number;
  side: keyof ContentSections.FlashCard;
};
const FlashCardsSideForm = ({ data, index, side }: FlashCardsSideFormProps) => {
  const {
    updateCard,
    removeCardImage,
    selectCardImage,
    replaceCardImageForRandom,
  } = useFlashCards();

  return (
    <>
      <ListItem>
        <ListItemText
          primary={
            <Typography
              color={(theme) => theme.palette.editor_text.main}
              fontWeight={600}
              textTransform={"capitalize"}
            >
              {`card ${index + 1} ${side}`}
            </Typography>
          }
        />
      </ListItem>

      <ListItem>
        <SelectDebounced
          placeholder={`Card ${side} Type`}
          defaultValue={data?.type}
          onChange={updateCard(index, side, "type")}
          options={[
            { label: "Text", value: "text" },
            { label: "Full card Image", value: "full-card-image" },
          ]}
        />
      </ListItem>
      {data?.type === "text" && side !== "back" && (
        <ListItem>
          <TitleInput
            label={`${side} Text`}
            onChange={updateCard(index, side, "text")}
            title={data?.text ?? ""}
            inputWrapperStyles={{
              width: "100%",
            }}
            placeholder={"title"}
          />
        </ListItem>
      )}

      {data?.type === "full-card-image" && (
        <>
          <ListItem
            secondaryAction={
              <IconButton
                onClick={
                  !data.media && !data.background_image
                    ? replaceCardImageForRandom(index, side)
                    : removeCardImage(index, side)
                }
                color="secondary"
              >
                {!data.background_image && !data.media ? <Add /> : <Remove />}
              </IconButton>
            }
          >
            <Typography
              color={"#fff"}
              textTransform={"capitalize"}
            >{`${side} Full Card Image`}</Typography>
          </ListItem>
          <ListItem>
            <ImageSelector
              onSelect={selectCardImage(index, side)}
              imageSrc={data?.background_image}
              media={data?.media}
            />
          </ListItem>
        </>
      )}
    </>
  );
};

export { FlashCardsSideForm };
