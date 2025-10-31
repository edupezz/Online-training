import { Course, CourseContent, CourseQuery } from "@models/Course";
import { Lessons } from "@models/Lessons";
import { APIService } from "./ApiService";

export namespace CourseServiceTypes {
  export type GetCourse = CourseContent;

  export type updateCourse = Omit<Course, "deleted_at">;
  export type updateStatusCourse = {
    id: number;
    status: Course.Status;
  };

  export type getDeleteCourseResponse = {
    message: string;
  };

  export type getCourseResponse = APIService.APIResponse<
    CourseContent[],
    { counts: { modules: number } }
  >;

  export type getByIdCourseResponse = CourseContent;
  export type updateCourseInput = Partial<CourseContent>;
  export type createCourseOutput = APIService.APIResponse<CourseContent>;
  export type getCourseLessonsOutput = APIService.APIResponse<Lessons[]>;

  export type createCourseInput = Pick<
    CourseContent,
    "title" | "language" | "banner_url" | "status" | "content"
  >;

  export type QueryParams = APIService.APIQueryOptions<CourseQuery>;
}
