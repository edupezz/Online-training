import { AxiosInstance } from "axios";
import { LearnersModelService } from "@models/services/LearnersService";
import { HttpClient } from "@services/http-client";
import { URLUtils } from "@utils/url";

export class LearnersService {
  private httpClient: AxiosInstance;
  private path = "/admin/companies";
  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient;
  }
  async get(
    id: number,
    query?: LearnersModelService.QueryParams
  ): Promise<LearnersModelService.getLearnerResponse> {
    const response = await this.httpClient.get<LearnersModelService.getLearnerResponse>(
      this.path + `/${id}/learners` + URLUtils.queryParser(query)
    );
    return response.data;
  }

  async getImportStatus(
    id: number
  ): Promise<LearnersModelService.getImportCSVResponse> {
    const response = await this.httpClient.get<LearnersModelService.getImportCSVResponse>(
      this.path + `/${id}/import-learners`
    );
    return response.data;
  }

  async getImportError(
    id: number
  ): Promise<string> {
    const response = await this.httpClient.get<string>(
      this.path + `/${id}/import-learners/download-errors`
    );
    return response.data;
  }

  async import({id, file, course_id, language, tags, community, additional_courses}: LearnersModelService.importCSVLearners, onUploadProgress: (progressEvent: any) => void) {
    const data = new FormData();

    data.append("file", file);
    data.append("course_id", course_id.toString());
    data.append("language", language);
    data.append("has_header", "true");
    data.append("tags", tags?.join(','));
    data.append("community", community.toString());
    data.append("additional_courses", additional_courses?.join(','));

    const response =
      await this.httpClient.post<LearnersModelService.getImportCSVResponse>(
        this.path + `/${id}/import-learners`,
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

export default new LearnersService(HttpClient);
