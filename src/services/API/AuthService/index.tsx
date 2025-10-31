import { AuthServiceTypes } from "@models/services/AuthService";
import { HttpClient } from "@services/http-client";
import { AxiosInstance } from "axios";

export class AuthService {
  private httpClient: AxiosInstance;
  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient;
  }
  async login({ email, password }: AuthServiceTypes.LoginInput) {
    await this.getCookies();
    const response = await this.httpClient.post<AuthServiceTypes.User>(
      "/admin/login",
      { email, password }
    );
    return response.data;
  }

  async logout() {
    "/admin/logout";
    const response = await this.httpClient.get("/admin/logout");
    return response.data;
  }
  async forgotPassword({ email }: AuthServiceTypes.forgotPasswordInput) {
    const response = await this.httpClient.post("/admin/forgot-password", {
      email,
    });
    return response.data;
  }

  async resetPassword(data: AuthServiceTypes.resetPasswordInput) {
    const response = await this.httpClient.post("/admin/reset-password", data);
    return response.data;
  }

  private async getCookies() {
    return await this.httpClient.get(import.meta.env.VITE_URL_CSRF);
  }
}

export default new AuthService(HttpClient);
