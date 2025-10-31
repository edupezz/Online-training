import { ContentSections } from "@models/Course/ContentSections";
import { APIService } from "@models/services/ApiService";

export namespace BlockServiceTypes {
  export type GetByIdOutput = ContentSections.Section;
  export type CreateBlockInput = Omit<
    ContentSections.Section,
    "id" | "block_name"
  >;

  export type CreateBlockOutput =
    APIService.APIResponse<ContentSections.Section>;

  export type UpdateProgressInput = {
    course_id: number;
    module_id?: number;
    lesson_id: number;
    block_id: number;
  };
}
