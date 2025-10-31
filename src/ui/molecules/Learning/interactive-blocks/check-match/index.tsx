import { useCallback, useState } from "react";
import { Box, Container } from "@mui/system";
import { ContentSections } from "@models/Course/ContentSections";
import { CheckMatchBanner } from "./check-match-banner";
import { Questions } from "./question";
import { useBlockApiAction } from "@hooks/lessons/useBlockApiActions";
import { useHandlerError } from "@utils/useHadlerError";
import { Lessons } from "@models/Lessons";
import { useToggle } from "@hooks/useToggle";
import { CheckMatchSaveScreen } from "./save-screen";

type CheckMath = {
  data: Partial<ContentSections.CheckMatch["data"]>;
  actualQuestion?: number;
  block?: ContentSections.Section;
  lesson?: Pick<Lessons, "id" | "course_id" | "module_id">;

  enableProgress?: boolean;
};

function calcScore(
  questions: ContentSections.CheckMatchQuestion[],
  answers: { questions: string[] }
) {
  const rightQuestions = questions.reduce((result, question, index) => {
    if (question.option.multiChoices) {
      const isIncorrect = (question.answer as string[]).some(
        (anwser) => !answers.questions[index].includes(anwser)
      );
      if (!isIncorrect) return (result += 1);
      return result;
    }
    return question.answer === answers.questions[index]
      ? (result += 1)
      : result;
  }, 0);

  return Math.round((rightQuestions * 100) / questions.length);
}

const CheckMatch = ({
  data: { passing_score, questions = [], banner, styles, options },
  enableProgress,
  block,
  lesson,
}: CheckMath) => {
  const { createAnswer } = useBlockApiAction();
  const { value: isSaving, simpleToggle: toggleiSSaving } = useToggle(false);
  const [started, setStarted] = useState(!banner);

  const [result, setResult] = useState<null | { score: number }>(null);

  const startQuiz = useCallback(() => {
    setStarted(true);
  }, []);

  const handerReplay = useCallback(() => {
    setStarted(!banner);
    setResult(null);
  }, []);

  const getScore = useCallback(
    (formData: { questions: string[] }) => {
      setResult({
        score: calcScore(questions, formData),
      });
    },
    [questions]
  );

  const saveAnswers = useCallback(
    async (formData: { questions: string[]; score: number }) => {
      toggleiSSaving();

      try {
        if (!block || !lesson) return;
        await createAnswer(block, lesson, formData);
      } catch (error) {
        useHandlerError(error);
      } finally {
        toggleiSSaving();
      }
    },
    [block, lesson]
  );

  const finisQuiz = useCallback(
    async (formData?: { questions: string[] }) => {
      if (!formData) return;
      const score = calcScore(questions, formData);
      if (enableProgress) {
        await saveAnswers({ ...formData, score });
      }
      setResult({
        score,
      });
    },
    [questions, enableProgress, saveAnswers]
  );
  if (isSaving) {
    return (
      <Box component={"section"} bgcolor={styles?.background_color}>
        <Container>
          <CheckMatchSaveScreen />
        </Container>
      </Box>
    );
  }
  return (
    <Box component={"section"} bgcolor={styles?.background_color}>
      <Container>
        {!started ? (
          <CheckMatchBanner banner={banner!} onStart={startQuiz} />
        ) : (
          <Questions
            finisQuiz={finisQuiz}
            passing_score={passing_score ?? 80}
            questions={questions}
            result={result}
            resetResult={handerReplay}
            options={options}
          />
        )}
      </Container>
    </Box>
  );
};

export { CheckMatch };
