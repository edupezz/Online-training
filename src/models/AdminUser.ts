export type AdminUser = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  current_password?: string;
  password?: string;
  password_confirmation?: string;
  avatar: string;
  avatar_base64?: string;
  last_login?: string;
  created_at: string;
  updated_at: string;
};
