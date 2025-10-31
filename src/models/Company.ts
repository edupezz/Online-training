import { StatusEnum } from "./Status";

export interface Company {
  id: number;
  name: string;
  learners: string;
  status: StatusEnum;
  start_date: string;
}
