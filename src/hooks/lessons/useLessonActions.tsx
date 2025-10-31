import { ContentSections } from "@models/Course/ContentSections";
import { Lessons } from "@models/Lessons";
import BlockService from "@services/API/BlockService";
import LessonsService from "@services/API/LessonsService";
import { useBlockApiAction } from "./useBlockApiActions";

export function useLessonAction() {
  const { finishBlock } = useBlockApiAction();
  async function lessonCanBeFineshed(lessonId: number) {
    const lesson = await LessonsService.getbyId(lessonId);
    const notDoneBlocks = lesson.data.blocks.filter(
      (block) => block.done === false
    );
    return notDoneBlocks.length === 1;
  }

  async function finishLesson(
    block: ContentSections.Section,
    lesson: Pick<Lessons, "id" | "course_id" | "module_id">
  ) {
    const canFinishLesson = lessonCanBeFineshed(lesson.id);
    if (!canFinishLesson) throw Error("You need complete this lesson ");
    return await finishBlock(block, lesson);
  }

  return { lessonCanBeFineshed, finishLesson };
}
