import { AnswersServiceTypes } from "@models/services/answers-service-types";
import { HttpClient } from "@services/http-client";
import { AxiosInstance } from "axios";

export class AnswersService {
  private httpClient: AxiosInstance;
  private path = "/answers";
  signal: AbortSignal | null = null;
  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient;
  }

  async create(input: AnswersServiceTypes.CreateInput) {
    const response = await this.httpClient.post<void>(this.path, input);
    return response.data;
  }
}

export default new AnswersService(HttpClient);
