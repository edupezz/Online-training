import { ContentSections } from "@models/Course/ContentSections";
import {
  Slide,
  Box,
  Typography,
  Paper,
  Divider,
  FormControlLabel,
  Button,
  RadioGroupProps,
  Checkbox,
} from "@mui/material";
import { Stack } from "@mui/system";
import { QuestionReponseTag } from "@ui/atoms/QuestionReponseTag";
import { useCallback, useMemo } from "react";
import { useState } from "react";
import { useWatch, Control } from "react-hook-form";

interface QuestionCardMultiChoicesProps
  extends ContentSections.CheckMatchQuestion,
    RadioGroupProps {
  name: string;
  control: Control<any>;
  onNext: () => void;
}

const QuestionCardMultiChoices = ({
  name,
  control,
  alternatives,
  answer,
  question,
  option,
  onNext,
  ...rest
}: QuestionCardMultiChoicesProps) => {
  const data = useWatch({ control });
  const [isRight, setIsRight] = useState<boolean | null>(null);

  const [key, index] = useMemo(() => name.split("."), []);

  const validadeAnswer = useCallback(() => {
    const selectedAnswer = data[key][index] as (string | boolean)[];
    const selectedAnswerFiltred = selectedAnswer.filter(
      (value) => value !== false
    );
    setIsRight(
      selectedAnswerFiltred.every((value) =>
        answer.includes(value as string)
      ) && selectedAnswerFiltred.length === answer.length
    );
  }, [data]);

  return (
    <Slide direction="left" in={true}>
      <Paper
        elevation={4}
        sx={{ mb: 4, p: 4, pb: 8, maxWidth: "800px", mx: "auto" }}
        component="section"
      >
        <Stack spacing={2}>
          <Box component={"header"}>
            <Typography
              component={"h1"}
              fontSize="1.8rem"
              lineHeight={"2rem"}
              fontWeight={"700"}
            >
              {question}
            </Typography>
          </Box>
          <Divider />

          {alternatives.map(({ label, value }, index) => (
            <FormControlLabel
              disabled={isRight !== null}
              key={index}
              control={
                <Checkbox
                  color="info"
                  sx={{
                    color: "#B8C4BB",
                    "&.Mui-checked": {
                      color: "#72CFCF",
                    },
                  }}
                />
              }
              value={value}
              label={label}
              {...control.register(`${name}.${index}`)}
            />
          ))}
        </Stack>
        {isRight != undefined && <QuestionReponseTag isRight={isRight} />}
        <Box mt={6} display="flex" justifyContent={"center"}>
          <Button
            variant="contained"
            color="primary"
            size="small"
            sx={{
              px: 4,
              py: 1,
              background: "#061235",
              width: "100%",
              maxWidth: "250px",
              borderRadius: "100px",
            }}
            onClick={isRight != null ? onNext : validadeAnswer}
            disabled={!data[key][index]}
          >
            {isRight != null ? "Next" : "Submit"}
          </Button>
        </Box>
      </Paper>
    </Slide>
  );
};

export { QuestionCardMultiChoices };
