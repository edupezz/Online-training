import { AxiosInstance } from "axios";
import { TagModelService } from "@models/services/TagService";
import { HttpClient } from "@services/http-client";
import { URLUtils } from "@utils/url";

export class TagService {
  private httpClient: AxiosInstance;
  private path = "/admin/tags";
  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient;
  }
  async get(
    query?: TagModelService.QueryParams
  ): Promise<TagModelService.getTagResponse> {
    const response = await this.httpClient.get<TagModelService.getTagResponse>(
      this.path + URLUtils.queryParser(query)
    );
    return response.data;
  }
}

export default new TagService(HttpClient);
