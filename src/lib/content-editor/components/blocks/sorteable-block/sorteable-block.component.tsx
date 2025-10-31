import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { ContentSections } from "@models/Course/ContentSections";
import { useLessonStore } from "@stores/lesson";
import { Sorting } from "@ui/molecules/Learning/interactive-blocks/Sorting";
import { forwardRef, useImperativeHandle } from "react";

export type SorteableBlockComponentRef = ComponentRef<"sorting"> | null;

interface SorteableBlockComponentProps {
  data: Partial<ContentSections.Sorting["data"]>;
}

const SorteableBlockComponent = forwardRef<
  SorteableBlockComponentRef,
  SorteableBlockComponentProps
>(({ data: initialData }: SorteableBlockComponentProps, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);

  const {
    currentData,
    getContent,
    updateStyles,
    setContent,
    updateContentByKey,
  } = useBlock<"sorting">({ initialData });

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
    [currentData]
  );

  return <Sorting data={currentData} />;
});

export { SorteableBlockComponent };
