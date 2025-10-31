import { ContentSections } from "@models/Course/ContentSections";
import { Stack } from "@mui/system";
import { Video } from "@ui/molecules/Learning/video";
import { ComponentRef } from "@lib/content-editor/@types/blocks";
import { forwardRef, useImperativeHandle } from "react";
import { useBlock } from "@lib/content-editor/hooks/useBlock";
import { BlockContextProvider } from "@lib/content-editor/context/block-context";
import { useLessonStore } from "@stores/lesson";

export type VideoElementRef = ComponentRef<"video">;

interface VideoElementNodeProps {
  data: Partial<ContentSections.Video["data"]>;
}

const VideoElementNode = forwardRef<VideoElementRef, VideoElementNodeProps>(
  ({ data }, ref) => {
    const lesson_id = useLessonStore((state) => state.lesson?.id);

    const { currentData, updateStyles, getContent, setContent, register } =
      useBlock<"video">({ initialData: data });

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
        <Stack py={2}>
          <Video data={currentData} editing={true} />
        </Stack>
      </BlockContextProvider>
    );
  }
);

export { VideoElementNode };
