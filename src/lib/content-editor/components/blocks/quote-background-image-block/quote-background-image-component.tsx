import { forwardRef, useImperativeHandle } from "react";
import { ContentSections } from "@models/Course/ContentSections";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { BlockContextProvider } from "@lib/content-editor/context/block-context";
import { useLessonStore } from "@stores/lesson";
import { QuoteWithBackgroundImage } from "@ui/molecules/Learning/quote-background-image";

export type QuoteBackgroundImageComponentRef =
  ComponentRef<"quote-background-image">;
type QuoteBackgroundImageComponentPros = {
  id?: string;
  data: Partial<ContentSections.QuoteWithImage["data"]>;
};
const QuoteBackgroundImageComponent = forwardRef<
  QuoteBackgroundImageComponentRef,
  QuoteBackgroundImageComponentPros
>(({ data }: QuoteBackgroundImageComponentPros, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);
  const { currentData, getContent, register, setContent, updateStyles } =
    useBlock<"quote-background-image">({ initialData: data });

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
      <QuoteWithBackgroundImage
        data={currentData}
        editable={true}
        register={register}
      />
    </BlockContextProvider>
  );
});

export { QuoteBackgroundImageComponent };
