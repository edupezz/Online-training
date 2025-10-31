import { Add } from "@mui/icons-material";
import { Typography, Button, Box, Container } from "@mui/material";
import { Stack } from "@mui/system";
import { QuestionEditor } from "./question-editor";
import { useCheckMatch } from "@lib/content-editor/context/blocks/check-match-contenxt";

const QuestionsList = () => {
  const { data, addQuestion } = useCheckMatch();

  return (
    <Box>
      <Stack spacing={1}>
        <Typography
          fontWeight={600}
          color={(theme) => theme.palette.editor_text.dark}
        >
          Questions
        </Typography>

        {data?.questions &&
          data.questions.map((question, index) => (
            <QuestionEditor
              index={index}
              question={question}
              key={`question.${index}.${data.questions.length}`}
            />
          ))}
        <Button color="editor" startIcon={<Add />} onClick={addQuestion}>
          New Question
        </Button>
      </Stack>
    </Box>
  );
};

export { QuestionsList };
