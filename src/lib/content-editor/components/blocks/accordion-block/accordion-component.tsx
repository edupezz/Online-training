import { ContentSections } from "@models/Course/ContentSections";
import { Accordion } from "@ui/molecules/Learning/interactive-blocks/accordion";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { BlockContextProvider } from "@lib/content-editor/context/block-context";
import { forwardRef, useImperativeHandle } from "react";
import { useLessonStore } from "@stores/lesson";
import { useBlock } from "@lib/content-editor/hooks/useBlock";

export type AccordionComponentRef = ComponentRef<"accordion">;

type AccordionComponentProps = {
  data: Partial<ContentSections.Accordion["data"]>;
};

const AccordionComponent = forwardRef<
  AccordionComponentRef,
  AccordionComponentProps
>(({ data }: AccordionComponentProps, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);

  const {
    currentData,
    getContent,
    setContent,
    register,
    updateStyles,
    updateContentByKey,
  } = useBlock<"accordion">({ initialData: data });
  useImperativeHandle(
    ref,
    () => {
      return {
        lesson_id,
        actions: {
          getContent,
          setContent,
          updateStyles,
          updateContentByKey,
        },
        data: currentData,
      };
    },
    [currentData]
  );
  return (
    <BlockContextProvider
      register={register}
      actions={{
        getContent,
        setContent,
        updateStyles,
      }}
    >
      <Accordion data={currentData} editable />
    </BlockContextProvider>
  );
});

export { AccordionComponent };
