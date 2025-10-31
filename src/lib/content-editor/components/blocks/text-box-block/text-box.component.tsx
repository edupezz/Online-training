import { forwardRef, useImperativeHandle } from "react";
import { ContentSections } from "@models/Course/ContentSections";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { BlockContextProvider } from "@lib/content-editor/context/block-context";
import { useLessonStore } from "@stores/lesson";
import { TextBox } from "@ui/molecules/Learning/interactive-blocks/text-box";

export type TextBoxComponentRef = ComponentRef<"text-box">;
type TextBoxComponentPros = {
  id?: string;
  data: Partial<ContentSections.TextBox["data"]>;
};
const TextBoxComponent = forwardRef<TextBoxComponentRef, TextBoxComponentPros>(
  ({ data }: TextBoxComponentPros, ref) => {
    const lesson_id = useLessonStore((state) => state.lesson?.id);
    const {
      currentData,
      getContent,
      register,
      setContent,
      updateStyles,
      updateContentByKey,
    } = useBlock<"text-box">({ initialData: data });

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
        <TextBox data={currentData} editable={true} register={register} />
      </BlockContextProvider>
    );
  }
);

export { TextBoxComponent };
