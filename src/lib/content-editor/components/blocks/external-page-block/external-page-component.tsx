import { ContentSections } from "@models/Course/ContentSections";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { forwardRef, useImperativeHandle } from "react";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { BlockContextProvider } from "@lib/content-editor/context/block-context";
import { useLessonStore } from "@stores/lesson";
import { ExternalPage } from "@ui/molecules/Learning/external-page";

export type ExternalPageElementRef = ComponentRef<"external-page">;

interface ExternalPageElementProps {
  data: Partial<ContentSections.ExternalPage["data"]>;
}

const ExternalPageComponent = forwardRef<
  ExternalPageElementRef,
  ExternalPageElementProps
>(({ data }, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);

  const { currentData, updateStyles, getContent, setContent, register } =
    useBlock<"external-page">({ initialData: data });

  useImperativeHandle(
    ref,
    () => {
      return {
        lesson_id,
        actions: {
          getContent,
          setContent,
          updateStyles,
        },
        data: currentData,
      };
    },
    [currentData]
  );
  return (
    <BlockContextProvider
      actions={{ getContent, setContent, updateStyles }}
      register={register}
    >
      <ExternalPage data={currentData} />
    </BlockContextProvider>
  );
});

export { ExternalPageComponent };
