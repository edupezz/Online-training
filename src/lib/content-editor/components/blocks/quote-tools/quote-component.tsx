import { ContentSections } from "@models/Course/ContentSections";
import { Stack } from "@mui/system";
import { forwardRef, useImperativeHandle, useState } from "react";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { useLessonStore } from "@stores/lesson";
import { Quote } from "@ui/molecules/Learning/quote";

export type QuoteElementRef = ComponentRef<"quote">;

interface QuoteElementNodeProps {
  data: Partial<ContentSections.Quote["data"]>;
}
const QuoteElementNode = forwardRef<QuoteElementRef, QuoteElementNodeProps>(
  ({ data }, ref) => {
    const lesson_id = useLessonStore((state) => state.lesson?.id);

    const { currentData, updateStyles, getContent, setContent, register } =
      useBlock<"quote">({ initialData: data });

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
      <Stack>
        <Quote editable={true} data={currentData} register={register} />
      </Stack>
    );
  }
);

export { QuoteElementNode };
