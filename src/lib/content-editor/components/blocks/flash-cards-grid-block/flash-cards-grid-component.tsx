import { forwardRef, useImperativeHandle } from "react";
import { ContentSections } from "@models/Course/ContentSections";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { BlockContextProvider } from "@lib/content-editor/context/block-context";
import { useLessonStore } from "@stores/lesson";
import { FlashCardsGrid } from "@ui/molecules/Learning/interactive-blocks/flash-cards-grid";

export type FlashCardsGridComponentRef = ComponentRef<"flash-cards-grid">;
type FlashCardsGridComponentPros = {
  id?: string;
  data: Partial<ContentSections.FlashCardsGrid["data"]>;
};
const FlashCardsGridComponent = forwardRef<
  FlashCardsGridComponentRef,
  FlashCardsGridComponentPros
>(({ data }: FlashCardsGridComponentPros, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);
  const {
    currentData,
    getContent,
    register,
    setContent,
    updateStyles,
    updateContentByKey,
  } = useBlock<"flash-cards-grid">({ initialData: data });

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
      <FlashCardsGrid data={currentData} />
    </BlockContextProvider>
  );
});

export { FlashCardsGridComponent };
