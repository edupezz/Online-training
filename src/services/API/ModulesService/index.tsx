import { Lessons } from "@models/Lessons";
import { ModulesServiceTypes } from "@models/services/ModulesService";
import { HttpClient } from "@services/http-client";
import { AxiosInstance } from "axios";

export class ModulesService {
  private httpClient: AxiosInstance;
  private path = "/modules";
  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient;
  }
  async getbyId(id: number) {
    const response = await this.httpClient.get<ModulesServiceTypes.GetCourse>(
      this.path + `/${id}/lessons`
    );
    return response.data;
  }

  async create(module: ModulesServiceTypes.CreateInput) {
    const response =
      await this.httpClient.post<ModulesServiceTypes.CreateOutput>(
        this.path,
        module
      );
    return response.data;
  }

  async patch(id: number, module: Partial<ModulesServiceTypes.CreateInput>) {
    const response =
      await this.httpClient.patch<ModulesServiceTypes.CreateOutput>(
        `${this.path}/${id}`,
        module
      );
    return response.data;
  }

  async delete(id: number) {
    const response =
      await this.httpClient.delete<ModulesServiceTypes.CreateOutput>(
        `${this.path}/${id}`
      );
    return response.data;
  }
  async getLessons(module_id: number) {
    const response =
      await this.httpClient.get<ModulesServiceTypes.getLessonsOutput>(
        `${this.path}/${module_id}/lessons`
      );
    return response.data;
  }
}

export default new ModulesService(HttpClient);
