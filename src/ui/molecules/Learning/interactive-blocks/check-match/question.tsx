import { ContentSections } from "@models/Course/ContentSections";
import { Control, useForm } from "react-hook-form";
import { QuestionCardMultiChoices } from "../../questionCardMultChoices";
import QuestionCard from "../../questionCard";
import { gerateUniqueId } from "@utils/gerateUniquiId";
import { forwardRef, useCallback, useState } from "react";
import { QuizScore } from "@ui/molecules/QuizScore";

function questionFactory(
  question: ContentSections.CheckMatchQuestion,
  index: number,
  control: Control<
    {
      questions: string[];
    },
    any
  >,
  handlerGoNext: (index: number) => () => void
) {
  if (!question) return null;
  return question?.option?.multiChoices ? (
    <QuestionCardMultiChoices
      key={gerateUniqueId()}
      {...question}
      name={`questions.${index}`}
      control={control}
      onNext={handlerGoNext((index += 1))}
    />
  ) : (
    <QuestionCard
      key={gerateUniqueId()}
      {...question}
      name={`questions.${index}`}
      control={control}
      onNext={handlerGoNext((index += 1))}
    />
  );
}

type QuestionsProps = {
  initialActualQuestion?: number;
  banner?: ContentSections.CheckMatchBanner;
  questions: ContentSections.CheckMatchQuestion[];
  result: { score: number } | null;
  resetResult: () => void;
  passing_score: number;
  options?: Partial<{
    retry: boolean;
    max_try: number;
  }>;
  finisQuiz: (data: { questions: string[] }) => void;
};

type QuestionsRef = {};
const Questions = forwardRef<any, QuestionsProps>(
  (
    {
      questions,
      initialActualQuestion,
      result,
      passing_score,
      options,
      finisQuiz,
      resetResult,
    },
    ref
  ) => {
    const [actualQuestion, setActualQuestion] = useState(
      initialActualQuestion ?? 0
    );

    const { control, reset, handleSubmit } = useForm({
      defaultValues: { questions: questions.map((q) => "") },
    });

    const handlerGoNext = useCallback(
      (index: number) => () => {
        if (index >= questions.length) {
          handleSubmit(finisQuiz)();
        }
        setActualQuestion(index);
      },
      [questions, finisQuiz]
    );

    const handerReplay = useCallback(() => {
      reset();
      resetResult();
      setActualQuestion(0);
    }, [null]);

    if (result)
      return (
        <QuizScore
          score={result.score}
          passing_score={passing_score ?? 0}
          onReplay={handerReplay}
          canRetry={options?.retry}
        />
      );

    return questionFactory(
      questions[actualQuestion],
      actualQuestion,
      control,
      handlerGoNext
    );
  }
);

export { Questions };
