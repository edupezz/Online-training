import { ContentSections } from "@models/Course/ContentSections";
import { Stack } from "@mui/system";
import { forwardRef, useCallback, useImperativeHandle, useState } from "react";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useToggle } from "@hooks/useToggle";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { ParagraphWithHeading } from "@ui/molecules/Learning/paragraph-heading";
import { useLessonStore } from "@stores/lesson";

export type ParagraphWithHeadingElementRef = ComponentRef<
  "paragraph-heading",
  {
    toggleToolBar: () => void;
  }
> | null;

interface ParagraphWithHeadingElementNodeProps {
  data: Partial<ContentSections.Heading["data"]>;
}
const ParagraphWithHeadingElementNode = forwardRef<
  ParagraphWithHeadingElementRef,
  ParagraphWithHeadingElementNodeProps
>(({ data }, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);
  const { currentData, updateStyles, getContent, setContent, register } =
    useBlock<"paragraph-heading">({ initialData: data });

  const { value: showToolBar, toggle } = useToggle(false);

  useImperativeHandle(
    ref,
    () => {
      return {
        lesson_id,
        actions: {
          updateStyles,
          getContent,
          setContent,
          toggleToolBar: toggle(),
        },
        data: currentData,
      };
    },
    [currentData]
  );

  return (
    <Stack spacing={2}>
      <ParagraphWithHeading
        editable={true}
        data={currentData}
        register={register}
      />
    </Stack>
  );
});

export { ParagraphWithHeadingElementNode };
