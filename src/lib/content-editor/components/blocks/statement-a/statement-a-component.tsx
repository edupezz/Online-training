import { ContentSections } from "@models/Course/ContentSections";
import { Stack } from "@mui/system";
import { forwardRef, useImperativeHandle } from "react";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { useLessonStore } from "@stores/lesson";
import { StatementA } from "@ui/molecules/Learning/statement-a";

export type StatementAElementRef = ComponentRef<"statement-a"> | null;

interface StatementAElementNodeProps {
  data: Partial<ContentSections.Heading["data"]>;
}
const StatementBElementNode = forwardRef<
  StatementAElementRef,
  StatementAElementNodeProps
>(({ data }, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);

  const { currentData, updateStyles, getContent, setContent, register } =
    useBlock<"statement-b">({ initialData: data });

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
      <StatementA
        editable={true}
        data={currentData}
        ref={register("text", { contentType: "html" })}
      />
    </Stack>
  );
});

export { StatementBElementNode };
