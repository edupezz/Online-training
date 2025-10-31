import { forwardRef, useImperativeHandle } from "react";
import { ContentSections } from "@models/Course/ContentSections";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { BlockContextProvider } from "@lib/content-editor/context/block-context";
import { useLessonStore } from "@stores/lesson";
import { FlashCardsStack } from "@ui/molecules/Learning/interactive-blocks/flash-cards-stack";

export type FlashCardsStackComponentRef = ComponentRef<"flash-cards-stack">;
type FlashCardsStackComponentPros = {
  id?: string;
  data: Partial<ContentSections.FlashCardsStack["data"]>;
};
const FlashCardsStackComponent = forwardRef<
  FlashCardsStackComponentRef,
  FlashCardsStackComponentPros
>(({ data }: FlashCardsStackComponentPros, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);
  const {
    currentData,
    getContent,
    register,
    setContent,
    updateStyles,
    updateContentByKey,
  } = useBlock<"flash-cards-stack">({ initialData: data });

  useImperativeHandle(
    ref,
    () => {
      return {
        lesson_id,
        actions: {
          updateStyles,
          getContent,
          setContent,
          updateContentByKey,
        },
        data: currentData,
      };
    },
    [currentData, lesson_id]
  );
  return (
    <BlockContextProvider
      actions={{ updateStyles, getContent, setContent }}
      register={register}
      editable={true}
    >
      <FlashCardsStack data={currentData} />
    </BlockContextProvider>
  );
});

export { FlashCardsStackComponent };
