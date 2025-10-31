import { forwardRef, useImperativeHandle } from "react";
import { ContentSections } from "@models/Course/ContentSections";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { BlockContextProvider } from "@lib/content-editor/context/block-context";
import { useLessonStore } from "@stores/lesson";
import { TextAndLink } from "@ui/molecules/Learning/interactive-blocks/text-and-link";

export type TextAndLinkComponentRef = ComponentRef<"text-and-link">;
type TextAndLinkComponentPros = {
  id?: string;
  data: Partial<ContentSections.QuoteWithImage["data"]>;
};
const TextAndLinkComponent = forwardRef<
  TextAndLinkComponentRef,
  TextAndLinkComponentPros
>(({ data }: TextAndLinkComponentPros, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);
  const { currentData, getContent, register, setContent, updateStyles } =
    useBlock<"text-and-link">({ initialData: data });

  useImperativeHandle(
    ref,
    () => {
      return {
        lesson_id,
        actions: {
          updateStyles,
          getContent,
          setContent,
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
      <TextAndLink data={currentData} editable={true} register={register} />
    </BlockContextProvider>
  );
});

export { TextAndLinkComponent };
