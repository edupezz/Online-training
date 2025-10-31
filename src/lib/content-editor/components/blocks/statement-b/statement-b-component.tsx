import { ContentSections } from "@models/Course/ContentSections";
import { Stack } from "@mui/system";
import { forwardRef, useCallback, useImperativeHandle, useState } from "react";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useToggle } from "@hooks/useToggle";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { useLessonStore } from "@stores/lesson";
import { StatementB } from "@ui/molecules/Learning/statement-b";

export type StatementBElementRef = ComponentRef<
  "statement-b",
  {
    toggleToolBar: () => void;
  }
> | null;

interface StatementBElementNodeProps {
  data: Partial<ContentSections.Heading["data"]>;
}
const StatementBElementNode = forwardRef<
  StatementBElementRef,
  StatementBElementNodeProps
>(({ data }, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);

  const { currentData, updateStyles, getContent, setContent, register } =
    useBlock<"statement-b">({ initialData: data });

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
      <StatementB
        editable={true}
        data={currentData}
        ref={register("text", { contentType: "html" })}
      />
    </Stack>
  );
});

export { StatementBElementNode };
