import {
  Checkbox,
  IconButton,
  ListItem,
  ListItemIcon,
  ListItemText,
  Radio,
} from "@mui/material";
import { ContentSections } from "@models/Course/ContentSections";
import { TitleInput } from "../../../../title-input";
import { ChangeEvent, useCallback } from "react";
import { Delete } from "@mui/icons-material";

type ChoiceEditorProps = {
  isMultiChoices?: boolean;
  choice: ContentSections.QuizAlternative;
  onUpdateChoice: (choice: ContentSections.QuizAlternative) => void;
  addAwnser?: (awnser: string) => void;
  removeAwnser?: (awnser: string) => void;
  onRemove: () => void;
  awnser: string | string[];
};
const ChoiceEditor = ({
  isMultiChoices,
  awnser,
  choice,
  onUpdateChoice,
  onRemove,
  addAwnser,
  removeAwnser,
}: ChoiceEditorProps) => {
  const updateQuestionTitle = useCallback(
    (title: string) => {
      onUpdateChoice({ ...choice, label: title });
    },
    [onUpdateChoice, choice]
  );

  const handlerMultiChoicesAwnserChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (event.currentTarget.checked) {
        addAwnser && addAwnser(choice.value);
      } else {
        removeAwnser && removeAwnser(choice.value);
      }
    },
    [addAwnser, removeAwnser, choice]
  );
  const isAwnser = Array.isArray(awnser)
    ? awnser.includes(choice.value)
    : awnser === choice.value;

  return (
    <ListItem
      secondaryAction={
        !isAwnser ? (
          <IconButton color="error" onClick={onRemove}>
            <Delete />
          </IconButton>
        ) : (
          <></>
        )
      }
    >
      <ListItemIcon
        sx={{
          px: 1.5,
          display: "flex",
          justifyContent: "center",
        }}
      >
        {(!isMultiChoices && <Radio color="editor" value={choice.value} />) || (
          <Checkbox
            color="editor"
            defaultChecked={isAwnser}
            onChange={handlerMultiChoicesAwnserChange}
          />
        )}
      </ListItemIcon>
      <ListItemText>
        <TitleInput
          title={choice.label}
          onChange={updateQuestionTitle}
          placeholder="Enter a choice value here..."
        />
      </ListItemText>
    </ListItem>
  );
};

export { ChoiceEditor };
