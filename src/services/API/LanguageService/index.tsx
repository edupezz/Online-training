import { LanguageServiceTypes } from "@models/services/LanguageService";
import { HttpClient } from "@services/http-client";
import { URLUtils } from "@utils/url";
import { AxiosInstance } from "axios";

export class LanguageService {
  private httpClient: AxiosInstance;
  private path = "/admin/languages";
  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient;
  }
  async get(query?: LanguageServiceTypes.LanguageQuery) {
    const response = await this.httpClient.get<LanguageServiceTypes.get>(
      this.path + URLUtils.queryParser(query)
    );
    return response.data;
  }
}

export default new LanguageService(HttpClient);
