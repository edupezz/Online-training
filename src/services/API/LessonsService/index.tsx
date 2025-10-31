import { LessonsServiceTypes } from "@models/services/LessonsService";
import { HttpClient } from "@services/http-client";
import { AxiosInstance } from "axios";

export class LessonsService {
  private httpClient: AxiosInstance;
  private path = "/lessons";
  signal: AbortSignal | null = null;
  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient;
  }
  setSignal(signal?: AbortSignal) {
    if (signal) {
      signal.addEventListener("abort", () => {
        this.signal = null;
      });
      this.signal = signal;
    }
    return this;
  }
  async getbyId(id: number) {
    const response = await this.httpClient.get<LessonsServiceTypes.GetLesson>(
      this.path + `/${id}`,
      { signal: this.signal ?? undefined }
    );
    return response.data;
  }
  async delete(id: number) {
    const response =
      await this.httpClient.delete<LessonsServiceTypes.GetLesson>(
        this.path + `/${id}`
      );
    return response.data;
  }
  async create(input: LessonsServiceTypes.CreateLessonInput) {
    const response =
      await this.httpClient.post<LessonsServiceTypes.CreateLessonOutput>(
        this.path,
        input
      );
    return response.data;
  }

  async update(id: number, input: LessonsServiceTypes.UpdateLessonInput) {
    const response =
      await this.httpClient.patch<LessonsServiceTypes.CreateLessonOutput>(
        `${this.path}/${id}`,
        input
      );
    return response.data;
  }
}

export default new LessonsService(HttpClient);
