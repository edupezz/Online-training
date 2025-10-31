import { AdminUser } from "@models/AdminUser";
import { APIService } from "@models/services/ApiService";

export namespace AdminUserServiceTypes {
  export type CreateInput = {
    id?: number;
    first_name: string;
    last_name: string;
    email: string;
    password?: string;
    password_confirmation?: string;
  };
  export type Role = {
    id: number;
    name: string;
    display_name: string;
    description: string;
    created_at?: string;
    updated_at?: string;
  };
  export type OutputUser = AdminUser;

  export type ListUsersOutput = APIService.APIResponse<AdminUser[]>;

  export type AdminUserQuery = APIService.APIQueryOptions<AdminUser>;

  export type CreateOutput = Required<Omit<AdminUser, "avatar">>;

  export type UpdateProfile = Pick<
    AdminUser,
    "first_name" | "last_name" | "password" | "password_confirmation" | "email"
  >;
}
