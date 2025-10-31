import { ContentSections } from "@models/Course/ContentSections";
import { Lessons } from "@models/Lessons";
import { AnswersServiceTypes } from "@models/services/answers-service-types";
import AnswersService from "@services/API/AnswersService";
import BlockService from "@services/API/BlockService";

export function useBlockApiAction() {
  async function createAnswer(
    block: ContentSections.Section,
    lesson: Pick<Lessons, "id" | "course_id" | "module_id">,
    data: any
  ) {
    const { id: block_id, lesson_id } = block;
    const { course_id, module_id } = lesson;

    const answer: AnswersServiceTypes.CreateInput = {
      block_id: block_id as number,
      course_id,
      lesson_id: lesson_id as number,
      module_id: module_id ?? undefined,
      answer: data,
    };
    return await AnswersService.create(answer);
  }

  async function finishBlock(
    block: ContentSections.Section,
    lesson: Pick<Lessons, "id" | "course_id" | "module_id">
  ) {
    const { id: block_id, lesson_id } = block;
    const { course_id, module_id } = lesson;

    return await BlockService.updateProgress({
      block_id: block_id as number,
      lesson_id: lesson_id as number,
      course_id: course_id,
      module_id: module_id ?? undefined,
    });
  }

  return { finishBlock, createAnswer };
}
