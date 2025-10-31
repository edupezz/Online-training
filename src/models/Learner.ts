import { Course } from "./Course";
import { TagModelService } from "./services/TagService";
import { StatusEnum } from "./Status";

export namespace Learner {
  export enum Role {
    MANAGER = "Manager",
  }
}
interface LeanerStatus {
  value: number;
  key: StatusEnum
  description: StatusEnum
}
export interface Learner {
  id: number;
  first_name: string;
  last_name: string;
  progress: number;
  role: Learner.Role;
  title: string;
  tags: TagModelService.TagModel[];
  email: string;
  course: string;
  main_course?: Course;
  status: LeanerStatus;
  started_journey: string;
  created_at?: string;
}

export type LearnerQuery = Omit<Learner, 'tags'> & {
  tags: string[];
}

export interface LearnerWithError extends Learner {
  conflict: string;
}
