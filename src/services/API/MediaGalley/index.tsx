import { AxiosInstance } from "axios";
import { MediaService } from "@models/services/MediaService";
import { HttpClient } from "@services/http-client";
import { URLUtils } from "@utils/url";

export class MediaGalleryService {
  private httpClient: AxiosInstance;
  private path = "/admin/media";
  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient;
  }
  async get(
    query?: MediaService.QueryParams
  ): Promise<MediaService.getMediaResponse> {
    const response = await this.httpClient.get<MediaService.getMediaResponse>(
      this.path + URLUtils.queryParser(query)
    );
    return response.data;
  }

  async getById(id: number): Promise<MediaService.getByIdMediaResponse> {
    const response =
      await this.httpClient.get<MediaService.getByIdMediaResponse>(
        this.path + `/${id}`
      );
    return response.data;
  }

  async post(
    { file, tags }: MediaService.createMedia,
    onUploadProgress: (progressEvent: any) => void
  ) {
    const data = new FormData();

    data.append("file", file);
    data.append("file_name", file.name);
    data.append("tags", tags.join(","));

    const response =
      await this.httpClient.post<MediaService.getByIdMediaResponse>(
        this.path,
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

  async update(
    id: number,
    media: MediaService.updateMedia
  ): Promise<MediaService.getByIdMediaResponse> {
    const response =
      await this.httpClient.put<MediaService.getByIdMediaResponse>(
        this.path + `/${id}`,
        media
      );
    return response.data;
  }

  async delete(id: number): Promise<MediaService.getDeleteMediaResponse> {
    const response =
      await this.httpClient.delete<MediaService.getDeleteMediaResponse>(
        this.path + `/${id}`
      );
    return response.data;
  }

  async attach(id: number, input: MediaService.AttachMediaInput) {
    const response =
      await this.httpClient.post<MediaService.getDeleteMediaResponse>(
        `${this.path}/${id}/attach`,
        input
      );
    return response.data;
  }

  async detach(id: number, input: MediaService.AttachMediaInput) {
    const response =
      await this.httpClient.post<MediaService.getDeleteMediaResponse>(
        `${this.path}/${id}/detach`,
        input
      );
    return response.data;
  }
}

export default new MediaGalleryService(HttpClient);
