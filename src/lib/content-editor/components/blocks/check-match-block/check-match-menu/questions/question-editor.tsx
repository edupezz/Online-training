import { ContentSections } from "@models/Course/ContentSections";
import { AddCircle, Delete, ExpandLess, ExpandMore } from "@mui/icons-material";
import {
  Collapse,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  RadioGroup,
  Switch,
  Typography,
} from "@mui/material";
import { ChangeEvent, useCallback } from "react";
import { TitleInput } from "../../../../title-input";
import { ChoiceEditor } from "./choice-editor";
import { gerateUniqueId } from "@utils/gerateUniquiId";
import { useToggle } from "@hooks/useToggle";
import { useCheckMatch } from "@lib/content-editor/context/blocks/check-match-contenxt";

type QuestionEditorProps = {
  index: number;
  question: ContentSections.CheckMatchQuestion;
};
const QuestionEditor = ({ index, question }: QuestionEditorProps) => {
  const { removeQuestion, updateQuestion } = useCheckMatch();
  const { toggle, value } = useToggle();

  const updateQuestionTitle = useCallback(
    (title: string) => {
      updateQuestion(index)({ ...question, question: title });
    },
    [updateQuestion, question]
  );

  const handlerUpdateChoice = useCallback(
    (index: number) => (choice: ContentSections.QuizAlternative) => {
      const alternatives = question.alternatives;
      if (!alternatives) return;
      if (alternatives?.[index]) {
        alternatives[index] = choice;
        updateQuestion(index)({ ...question, alternatives: [...alternatives] });
      }
    },
    [updateQuestion, question]
  );

  const handlerChangeMuiltChoice = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const option = question.option || {};
      option.multiChoices = event.currentTarget.checked;

      if (option.multiChoices) {
        const answers = Array.isArray(question.answer)
          ? question.answer
          : [question.answer];
        updateQuestion(index)({
          ...question,
          option,
          answer: answers,
        });

        return;
      }
      const answer = Array.isArray(question.answer)
        ? question.answer[0]
        : question.answer;

      updateQuestion(index)({ ...question, option, answer });
    },
    [updateQuestion, question]
  );

  const handlerAddChoice = useCallback(() => {
    const alternatives = question.alternatives ?? [];
    alternatives.push({
      label: ` Choice ${alternatives.length + 1}`,
      value: gerateUniqueId(),
    });
    updateQuestion(index)({ ...question, alternatives: [...alternatives] });
  }, [updateQuestion, question]);

  const handlerRemoveChoice = useCallback(
    (index: number) => () => {
      const alternatives = question.alternatives ?? [];
      let awnser = question.answer;

      if (!alternatives) return;
      const newAlternative = alternatives.filter(
        (_, questionIndex) => questionIndex != index
      );
      if (newAlternative.length === 1) {
        awnser = newAlternative[0].value;
      }
      updateQuestion(index)({
        ...question,
        alternatives: newAlternative,
        answer: awnser,
      });
    },
    [updateQuestion, question]
  );
  const handlerChangeRadioCorrectAnwser = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const answer = event.currentTarget.value;
    updateQuestion(index)({ ...question, answer });
  };

  const handlerAddCorrectAnwser = (answerToBeAdded: string) => {
    const answers = Array.isArray(question.answer)
      ? question.answer
      : [question.answer];
    answers.push(answerToBeAdded);
    updateQuestion(index)({
      ...question,
      answer: answers,
    });
  };
  const handlerRemoveCorrectAnwser = (answerToBeRemoved: string) => {
    const answers = question.answer as string[];

    updateQuestion(index)({
      ...question,
      answer: answers.filter((answer) => answer !== answerToBeRemoved),
    });
  };
  return (
    <List>
      <ListItem
        secondaryAction={
          <IconButton color="error" onClick={removeQuestion(index)}>
            <Delete />
          </IconButton>
        }
      >
        <ListItemIcon>
          <IconButton sx={{ color: "#fff" }} onClick={toggle()}>
            {value ? <ExpandLess /> : <ExpandMore />}
          </IconButton>
        </ListItemIcon>
        <ListItemText
          secondary={
            <Typography
              color={(theme) => theme.palette.editor_text.main}
              fontSize=".8rem"
            >
              {question.question}
            </Typography>
          }
          primary={
            <Typography
              fontWeight={600}
              color={(theme) => theme.palette.editor_text.main}
            >
              {`Question ${index + 1}`}
            </Typography>
          }
        />
      </ListItem>
      <Collapse in={value} unmountOnExit>
        <ListItem>
          <ListItemText>
            <TitleInput
              onChange={updateQuestionTitle}
              title={question.question}
            />
          </ListItemText>
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <Switch
              color="info"
              checked={question.option.multiChoices}
              onChange={handlerChangeMuiltChoice}
            />
          </ListItemIcon>
          <ListItemText
            primary={
              <Typography
                fontWeight={500}
                color={(theme) => theme.palette.editor_text.main}
              >
                {`Multichoice`}
              </Typography>
            }
          />
        </ListItem>

        <ListItem>
          <List
            subheader={
              <ListItem>
                <ListItemIcon
                  sx={{
                    px: 2,
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Typography
                    fontWeight={600}
                    color={(theme) => theme.palette.editor_text.main}
                  >
                    Correct
                  </Typography>
                </ListItemIcon>
                <ListItemText>
                  <Typography
                    fontWeight={600}
                    color={(theme) => theme.palette.editor_text.main}
                  >
                    Choice Text
                  </Typography>
                </ListItemText>
              </ListItem>
            }
          >
            {!question.option?.multiChoices ? (
              <RadioGroup
                value={question.answer}
                onChange={handlerChangeRadioCorrectAnwser}
              >
                <>
                  {question.alternatives.map((choice, choiceIndex) => (
                    <ChoiceEditor
                      key={gerateUniqueId()}
                      choice={choice}
                      onUpdateChoice={handlerUpdateChoice(choiceIndex)}
                      onRemove={handlerRemoveChoice(index)}
                      awnser={question.answer}
                    />
                  ))}
                </>
              </RadioGroup>
            ) : (
              question.alternatives.map((choice, choiceIndex) => (
                <ChoiceEditor
                  isMultiChoices={true}
                  key={gerateUniqueId()}
                  choice={choice}
                  onUpdateChoice={handlerUpdateChoice(choiceIndex)}
                  addAwnser={handlerAddCorrectAnwser}
                  removeAwnser={handlerRemoveCorrectAnwser}
                  onRemove={handlerRemoveChoice(index)}
                  awnser={question.answer}
                />
              ))
            )}

            <ListItem onClick={handlerAddChoice}>
              <ListItemIcon
                sx={{
                  px: 2,
                  display: "flex",
                  justifyContent: "center",
                  color: "#fff",
                }}
              >
                <AddCircle />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography color={"#fff"} fontWeight={600}>
                    New Choice option
                  </Typography>
                }
              />
            </ListItem>
          </List>
        </ListItem>
      </Collapse>
    </List>
  );
};

export { QuestionEditor };
