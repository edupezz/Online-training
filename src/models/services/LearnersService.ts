import { Learner, LearnerQuery } from "@models/Learner";
import { APIService } from "./ApiService";

export namespace LearnersModelService {

  export type getDeleteLearnerResponse = {
    message: string
  };

  export type importCSVLearners = {
    id: number,
    course_id: number,
    language: string,
    file: File,
    additional_courses: string[],
    tags: string[],
    community: boolean
  };

  export type getImportCSVResponse = {
    finished: boolean,
    total: number,
    pending: number,
    imported: number,
    failed: number,
    progress: number
  }

  export type getImportCSVError = {
    message: string
  }

  export type getLearnerResponse = APIService.APIResponse<Learner[]>;
  export type getByIdLearnerResponse = Learner;
  export type QueryParams = APIService.APIQueryOptions<LearnerQuery>;
}
