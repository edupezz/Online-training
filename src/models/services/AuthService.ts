import { AdminUser } from "./../AdminUser";
export namespace AuthServiceTypes {
  export type LoginInput = {
    email: string;
    password: string;
  };

  export type forgotPasswordInput = {
    email: string;
  };

  export type resetPasswordInput = {
    email: string;
    password: string;
    password_confirmation: string;
    token: string;
  };

  export type User = AdminUser;
}
