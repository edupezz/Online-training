import { LearnerUserServiceTypes } from "@models/services/LearnerUserService";
import { HttpClient } from "@services/http-client";
import { AxiosInstance } from "axios";

export class UserService {
  private httpClient: AxiosInstance;
  private path = `/user`;
  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient;
  }

  async me() {
    const response =
      await this.httpClient.get<LearnerUserServiceTypes.OutputUser>(
        this.path + "/me"
      );
    return response.data;
  }
}

export default new UserService(HttpClient);
