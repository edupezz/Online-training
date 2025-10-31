import { ContentSections } from "@models/Course/ContentSections";
import { Stack } from "@mui/system";
import { forwardRef, useImperativeHandle } from "react";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useToggle } from "@hooks/useToggle";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { useLessonStore } from "@stores/lesson";
import { DividerBlock } from "@ui/molecules/Learning/divider";

export type DividerBlockElementRef = ComponentRef<"divider-block"> | null;

interface DividerBlockElementNodeProps {
  data: Partial<ContentSections.Heading["data"]>;
}
const DividerBlockElementNode = forwardRef<
  DividerBlockElementRef,
  DividerBlockElementNodeProps
>(({ data }, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);

  const {
    currentData,
    updateStyles,
    getContent,
    setContent,
    updateContentByKey,
  } = useBlock<"divider-block">({ initialData: data });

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

  return <DividerBlock data={currentData} />;
});

export { DividerBlockElementNode };
