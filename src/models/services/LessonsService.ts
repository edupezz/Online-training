import { Lessons } from "@models/Lessons";
import { APIService } from "@models/services/ApiService";

export namespace LessonsServiceTypes {
  export type GetLesson = APIService.APIResponse<Lessons>;

  export type CreateLessonInput = Omit<Lessons, "id" | "blocks">;
  export type UpdateLessonInput = Partial<Omit<Lessons, "id" | "blocks">>;

  export type CreateLessonOutput = APIService.APIResponse<
    Omit<Lessons, "blocks">
  >;
}
