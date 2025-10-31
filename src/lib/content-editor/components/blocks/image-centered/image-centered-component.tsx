import { ImageCentered } from "@ui/molecules/Learning/Image-centered";
import { forwardRef, useImperativeHandle } from "react";
import { ContentSections } from "@models/Course/ContentSections";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { Stack } from "@mui/system";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { BlockContextProvider } from "@lib/content-editor/context/block-context";
import { useLessonStore } from "@stores/lesson";

export type ImageCenteredComponentRef = ComponentRef<"image-centered">;
type ImageCenterComponentPros = {
  id?: string;
  data: Partial<ContentSections.ImageCentered["data"]>;
};
const ImageCenterComponent = forwardRef<
  ImageCenteredComponentRef,
  ImageCenterComponentPros
>(({ data }: ImageCenterComponentPros, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);

  const {
    currentData,
    getContent,
    register,
    setContent,
    updateStyles,
    updateContentByKey,
  } = useBlock<"image-centered">({ initialData: data });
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
        <ImageCentered data={currentData} editable={true} />
      </Stack>
    </BlockContextProvider>
  );
});

export { ImageCenterComponent };
