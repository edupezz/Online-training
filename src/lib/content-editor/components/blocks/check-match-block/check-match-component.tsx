import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { ContentSections } from "@models/Course/ContentSections";
import { useLessonStore } from "@stores/lesson";
import { CheckMatch } from "@ui/molecules/Learning/interactive-blocks/check-match";
import { forwardRef, useImperativeHandle } from "react";

export type CheckMatchComponentRef = ComponentRef<"check-match"> | null;
type CheckMatchComponentProps = {
  data: ContentSections.CheckMatch["data"];
};
const CheckMatchComponent = forwardRef<
  CheckMatchComponentRef,
  CheckMatchComponentProps
>(({ data }: CheckMatchComponentProps, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);

  const { currentData, updateStyles, getContent, setContent, register } =
    useBlock<"check-match">({ initialData: data });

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
  return <CheckMatch data={currentData} />;
});

export { CheckMatchComponent };
