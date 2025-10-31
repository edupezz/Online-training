import { forwardRef, useImperativeHandle } from "react";
import { ContentSections } from "@models/Course/ContentSections";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { BlockContextProvider } from "@lib/content-editor/context/block-context";
import { useLessonStore } from "@stores/lesson";
import { TextOnImage } from "@ui/molecules/Learning/text-on-image";

export type TextOnImageComponentRef = ComponentRef<"text-on-image">;
type TextOnImageComponentPros = {
  id?: string;
  data: Partial<ContentSections.TextOnImage["data"]>;
};
const TextOnImageComponent = forwardRef<
  TextOnImageComponentRef,
  TextOnImageComponentPros
>(({ data }: TextOnImageComponentPros, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);
  const { currentData, getContent, register, setContent, updateStyles } =
    useBlock<"text-on-image">({ initialData: data });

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
      <TextOnImage data={currentData} editable={true} register={register} />
    </BlockContextProvider>
  );
});

export { TextOnImageComponent };
