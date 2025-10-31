import { CourseModule } from "@models/Course/CourseSections";
import { Lessons } from "@models/Lessons";
import { APIService } from "./ApiService";
export namespace ModulesServiceTypes {
  export type GetCourse = CourseModule.Module;
  export type CreateInput = Omit<CourseModule.Module, "id" | "lessons">;
  export type CreateOutput = Omit<
    APIService.APIResponse<CourseModule.Module>,
    "meta" | "links"
  >;

  export type getLessonsOutput = Omit<
    APIService.APIResponse<Lessons[]>,
    "meta" | "links"
  >;
}
