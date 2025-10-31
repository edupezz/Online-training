import { BlockServiceTypes } from "@models/services/block-service-types";
import { HttpClient } from "@services/http-client";
import { AxiosInstance } from "axios";

export class BlockService {
  private httpClient: AxiosInstance;
  private path = "/blocks";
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
    const response = await this.httpClient.get<BlockServiceTypes.GetByIdOutput>(
      this.path + `/${id}`,
      { signal: this.signal ?? undefined }
    );
    return response.data;
  }
  async delete(id: number) {
    const response = await this.httpClient.delete(this.path + `/${id}`);
    return response.data;
  }
  async create(input: BlockServiceTypes.CreateBlockInput) {
    const response =
      await this.httpClient.post<BlockServiceTypes.CreateBlockOutput>(
        this.path,
        input
      );
    return response.data;
  }

  async update(id: number, input: Partial<BlockServiceTypes.CreateBlockInput>) {
    const response =
      await this.httpClient.patch<BlockServiceTypes.CreateBlockOutput>(
        `${this.path}/${id}`,
        input
      );
    return response.data;
  }
  async updateProgress(input: BlockServiceTypes.UpdateProgressInput) {
    const response = await this.httpClient.post<{ lessonProgress: number }>(
      "/progress",
      input
    );
    return response.data;
  }
}

export default new BlockService(HttpClient);
