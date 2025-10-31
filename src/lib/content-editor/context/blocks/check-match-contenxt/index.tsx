import { ContentSections } from "@models/Course/ContentSections";
import { useEditorStore } from "@stores/editor";
import { ListActions } from "@utils/ListActions";
import { gerateUniqueId } from "@utils/gerateUniquiId";
import { useHandlerError } from "@utils/useHadlerError";

import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type CheckMatchContenxtProps = {
  data?: ContentSections.CheckMatch["data"];
  updateQuestion: (
    index: number
  ) => (question: ContentSections.CheckMatchQuestion) => void;

  removeQuestion: (index: number) => () => void;
  addQuestion: () => void;
  updateCheckMatch: (data: Partial<ContentSections.CheckMatch["data"]>) => void;
};

const CheckMatchContext = createContext({} as CheckMatchContenxtProps);

type CheckMatchContenxtProviderProps = {
  children: ReactNode | ReactNode[];
  id: string;
};

const CheckMatchContenxtProvider = ({
  children,
  id,
}: CheckMatchContenxtProviderProps) => {
  const [data, setData] = useState<ContentSections.CheckMatch["data"]>();
  const getBlockDataByID = useEditorStore((state) => state.getBlockDataByID);
  const getBlockById = useEditorStore((state) => state.getBlockByID);

  const handlerUpdateQuestion = useCallback(
    (index: number) => (question: ContentSections.CheckMatchQuestion) => {
      setData((old) => {
        const questions = old?.questions;
        if (!questions) return old;
        if (questions?.[index]) questions[index] = question;
        return { ...old, questions: [...questions] };
      });
    },
    []
  );

  const handlerAddQuestion = useCallback(() => {
    setData((old) => {
      const questions = old?.questions;
      if (!questions) return old;
      const choice = { label: "Choice 1", value: gerateUniqueId() };
      questions.push({
        question: `Question ${questions.length + 1}`,
        alternatives: [choice],
        answer: choice.value,
        option: { multiChoices: false },
      });
      return { ...old, questions: [...questions] };
    });
  }, []);

  const handlerRemoveQuestion = useCallback(
    (index: number) => () => {
      try {
        const questions = ListActions.removeByIndex(
          index,
          data?.questions ?? []
        );
        if (questions.length < 1) throw Error("You can`t remove all Questions");
        setData({ ...data, questions } as ContentSections.CheckMatch["data"]);
      } catch (error) {
        useHandlerError(error);
      }
    },
    [data]
  );

  const handlerUpdateCheckMatch = useCallback(
    (data: Partial<ContentSections.CheckMatch["data"]>) => {
      setData(
        (old) => ({ ...old, ...data } as ContentSections.CheckMatch["data"])
      );
    },
    []
  );

  useEffect(() => {
    const block = getBlockById(id);
    if (!block) return;
    block.call("updateData", data);
  }, [data]);

  useEffect(() => {
    const block = getBlockDataByID(id);
    setData(block);
  }, []);

  return (
    <CheckMatchContext.Provider
      value={{
        data: data,
        addQuestion: handlerAddQuestion,
        removeQuestion: handlerRemoveQuestion,
        updateQuestion: handlerUpdateQuestion,
        updateCheckMatch: handlerUpdateCheckMatch,
      }}
    >
      {children}
    </CheckMatchContext.Provider>
  );
};

export const useCheckMatch = () => {
  return useContext(CheckMatchContext);
};
export { CheckMatchContenxtProvider };
