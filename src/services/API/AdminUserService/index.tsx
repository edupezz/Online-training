import { AdminUserServiceTypes } from "@models/services/AdminUserService";
import { HttpClient } from "@services/http-client";
import { URLUtils } from "@utils/url";
import { AxiosInstance } from "axios";

export class AdminUserService {
  private httpClient: AxiosInstance;
  private path = "/admin/user";
  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient;
  }
  async create(input: AdminUserServiceTypes.CreateInput) {
    const response =
      await this.httpClient.post<AdminUserServiceTypes.CreateOutput>(
        this.path + "/create",
        input
      );
    return response.data;
  }

  async update(input: AdminUserServiceTypes.CreateInput, id: number) {
    const response =
      await this.httpClient.patch<AdminUserServiceTypes.CreateOutput>(
        `${this.path}/${id}`,
        input
      );
    return response.data;
  }

  async me() {
    const response =
      await this.httpClient.get<AdminUserServiceTypes.OutputUser>(
        this.path + "/me"
      );
    return response.data;
  }

  async get(query?: AdminUserServiceTypes.AdminUserQuery) {
    const response = await this.httpClient.get<AdminUserServiceTypes.ListUsersOutput>(
      this.path + URLUtils.queryParser(query)
    );
    return response.data
  }

  async getById(id: number):Promise<AdminUserServiceTypes.CreateInput>{
    const response = await this.httpClient.get(
      `${this.path}/${id}`
    );
    return response.data
  }

  async deleteAdminUser(id: number){
    const response = await this.httpClient.delete(
      `${this.path}/${id}`
    );
    return response.data;
  }

  async avatarUpload(file: File, onUploadProgress?: (progressEvent: any) => void) {
    const data = new FormData();

    data.append("avatar", file);

    const response =
      await this.httpClient.post<AdminUserServiceTypes.OutputUser>(
        this.path + '/avatar-upload',
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          onUploadProgress,
        }
      );
    return response.data;
  }
}

export default new AdminUserService(HttpClient);
