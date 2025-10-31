import { AdminUser } from "@models/AdminUser";

export namespace LearnerUserServiceTypes {
  export type Role = {
    id: number;
    name: string;
    display_name: string;
    description: string;
    created_at?: string;
    updated_at?: string;
  };
  export type OutputUser = AdminUser & { roles: Role[] };
}
