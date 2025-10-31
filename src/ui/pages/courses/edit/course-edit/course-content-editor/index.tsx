import { ContentEditor } from "@lib/content-editor";
import { EditorData } from "@lib/content-editor/@types/blocks";
import { useCourseStore } from "@stores/course";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { Suspense, useCallback } from "react";

const CourseContentEditor = () => {
  const update = useCourseStore((state) => state.update);
  const content = useCourseStore((state) => state.course?.content);
  const handlerUpdate = useCallback((data: EditorData) => {
    update("content", { blocks: data.blocks });
  }, []);

  return (
    <Suspense fallback={<LoadingBox size={100} />}>
      <ContentEditor
        content={content!}
        onChange={handlerUpdate}
        activeTools={[
          "heading",
          "video",
          "accordion",
          "image-centered",
          "image-full-width",
        ]}
      />
    </Suspense>
  );
};

export { CourseContentEditor };
