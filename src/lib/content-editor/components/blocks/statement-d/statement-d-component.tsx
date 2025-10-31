import { ContentSections } from "@models/Course/ContentSections";
import { Stack } from "@mui/system";
import { forwardRef, useCallback, useImperativeHandle, useState } from "react";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { StatementD } from "@ui/molecules/Learning/statement-d";
import { useLessonStore } from "@stores/lesson";

export type StatementDElementRef = ComponentRef<"statement-d"> | null;

interface StatementDElementNodeProps {
  data: Partial<ContentSections.Heading["data"]>;
}
const StatementDElementNode = forwardRef<
  StatementDElementRef,
  StatementDElementNodeProps
>(({ data }, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);

  const { currentData, updateStyles, getContent, setContent, register } =
    useBlock<"statement-d">({ initialData: data });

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
    [currentData]
  );

  return (
    <Stack spacing={2}>
      <StatementD
        editable={true}
        data={currentData}
        ref={register("text", { contentType: "html" })}
      />
    </Stack>
  );
});

export { StatementDElementNode };
