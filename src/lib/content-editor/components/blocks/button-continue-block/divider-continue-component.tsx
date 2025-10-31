import { forwardRef, useImperativeHandle } from "react";
import { ContentSections } from "@models/Course/ContentSections";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { BlockContextProvider } from "@lib/content-editor/context/block-context";
import { useLessonStore } from "@stores/lesson";
import { DividerContinue } from "@ui/molecules/Learning/interactive-blocks/divider-continue";

export type DividerContinueComponentRef = ComponentRef<"divider-continue">;
type DividerContinueComponentPros = {
  id?: string;
  data: Partial<ContentSections.DividerContinue["data"]>;
};
const DividerContinueComponent = forwardRef<
  DividerContinueComponentRef,
  DividerContinueComponentPros
>(({ data }: DividerContinueComponentPros, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);
  const {
    currentData,
    getContent,
    register,
    setContent,
    updateStyles,
    updateContentByKey,
  } = useBlock<"divider-continue">({ initialData: data });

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
    >
      <DividerContinue data={currentData} editable={true} />
    </BlockContextProvider>
  );
});

export { DividerContinueComponent };
