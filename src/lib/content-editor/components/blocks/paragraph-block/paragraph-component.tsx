import { ContentSections } from "@models/Course/ContentSections";
import { Paragraph } from "@ui/molecules/Learning/paragraph";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { forwardRef, useCallback, useImperativeHandle } from "react";
import { useLessonStore } from "@stores/lesson";
type ParagraphAction = {
  getElement: (
    key: keyof Partial<ContentSections.Paragraph["data"]>
  ) => HTMLElement | null;
};
export type ParagraphComponentRef = ComponentRef<"paragraph", ParagraphAction>;

export type ParagraphComponentProps = {
  data: Partial<ContentSections.Paragraph["data"]>;
};
const ParagraphComponent = forwardRef<
  ParagraphComponentRef,
  ParagraphComponentProps
>(({ data }, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);
  const {
    currentData,
    getContent,
    register,
    setContent,
    updateStyles,
    reset,
    getElement,
  } = useBlock<"paragraph">({ initialData: data });

  const handlerGetElement = useCallback(
    (key: keyof Partial<ContentSections.Paragraph["data"]>) => {
      const ref = getElement(key);
      if (ref) return ref.element;
      return null;
    },
    []
  );
  useImperativeHandle(
    ref,
    () => {
      return {
        lesson_id,
        actions: {
          getContent,
          register,
          setContent,
          updateStyles,
          reset,
          getElement: handlerGetElement,
        },
        data: currentData,
      };
    },
    [currentData]
  );
  return (
    <Paragraph data={currentData} editable={true} ref={register("text")} />
  );
});

export { ParagraphComponent };
