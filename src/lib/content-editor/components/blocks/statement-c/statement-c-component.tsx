import { ContentSections } from "@models/Course/ContentSections";
import { Stack } from "@mui/system";
import { forwardRef, useCallback, useImperativeHandle, useState } from "react";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useToggle } from "@hooks/useToggle";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { StatementC } from "@ui/molecules/Learning/statement-c";
import { useLessonStore } from "@stores/lesson";

export type StatementCElementRef = ComponentRef<
  "statement-c",
  {
    toggleToolBar: () => void;
  }
> | null;

interface StatementCElementNodeProps {
  data: Partial<ContentSections.Heading["data"]>;
}
const StatementCElementNode = forwardRef<
  StatementCElementRef,
  StatementCElementNodeProps
>(({ data }, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);

  const { currentData, updateStyles, getContent, setContent, register } =
    useBlock<"statement-c">({ initialData: data });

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
      <StatementC
        editable={true}
        data={currentData}
        ref={register("text", { contentType: "html" })}
      />
    </Stack>
  );
});

export { StatementCElementNode };
