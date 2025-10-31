import { forwardRef, useImperativeHandle } from "react";
import { ContentSections } from "@models/Course/ContentSections";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { Stack } from "@mui/system";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { BlockContextProvider } from "@lib/content-editor/context/block-context";
import { ImageFullWith } from "@ui/molecules/Learning/image-full-width";
import { useLessonStore } from "@stores/lesson";

export type ImageFullWidthComponentRef = ComponentRef<"image-full-width">;
type ImageFullWidthComponentPros = {
  id?: string;
  data: Partial<ContentSections.ImageCentered["data"]>;
};
const ImageFullWidthComponent = forwardRef<
  ImageFullWidthComponentRef,
  ImageFullWidthComponentPros
>(({ data }: ImageFullWidthComponentPros, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);
  const {
    currentData,
    getContent,
    register,
    setContent,
    updateStyles,
    updateContentByKey,
  } = useBlock<"image-full-width">({ initialData: data });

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
    [currentData, lesson_id]
  );
  return (
    <BlockContextProvider
      actions={{ updateStyles, getContent, setContent }}
      register={register}
    >
      <Stack spacing={2}>
        <ImageFullWith
          data={currentData}
          editable={true}
          ref={register("caption", { contentType: "html" })}
        />
      </Stack>
    </BlockContextProvider>
  );
});

export { ImageFullWidthComponent };
