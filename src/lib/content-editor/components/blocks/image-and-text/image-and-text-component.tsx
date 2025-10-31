import { forwardRef, useImperativeHandle } from "react";
import { ContentSections } from "@models/Course/ContentSections";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { BlockContextProvider } from "@lib/content-editor/context/block-context";
import { useLessonStore } from "@stores/lesson";
import { ImageAndText } from "@ui/molecules/Learning/image-and-text";

export type ImageAndTextComponentRef = ComponentRef<"image-and-text">;
type ImageAndTextComponentPros = {
  id?: string;
  data: Partial<ContentSections.ImageAndText["data"]>;
};
const ImageAndTextComponent = forwardRef<
  ImageAndTextComponentRef,
  ImageAndTextComponentPros
>(({ data }: ImageAndTextComponentPros, ref) => {
  const lesson_id = useLessonStore((state) => state.lesson?.id);
  const { currentData, getContent, register, setContent, updateStyles } =
    useBlock<"image-and-text">({ initialData: data });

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
    [currentData, lesson_id]
  );
  return (
    <BlockContextProvider
      actions={{ updateStyles, getContent, setContent }}
      register={register}
    >
      <ImageAndText data={currentData} editable={true} register={register} />
    </BlockContextProvider>
  );
});

export { ImageAndTextComponent };
