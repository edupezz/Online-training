import { ContentSections } from "@models/Course/ContentSections";
import { Stack } from "@mui/system";
import { forwardRef, useImperativeHandle } from "react";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { useLessonStore } from "@stores/lesson";
import { File } from "@ui/molecules/Learning/file";

export type AttachmentElementRef = ComponentRef<"file"> | null;

interface AttachmentElementNodeProps {
  data: Partial<ContentSections.File["data"]>;
}
const AttachmentElementNode = forwardRef<
  AttachmentElementRef,
  AttachmentElementNodeProps
>(({ data }, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);

  const {
    currentData,
    updateStyles,
    getContent,
    setContent,
    updateContentByKey,
  } = useBlock<"statement-b">({ initialData: data });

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

  return (
    <Stack spacing={2}>
      <File data={currentData} />
    </Stack>
  );
});

export { AttachmentElementNode };
