import { AxiosInstance } from "axios";
import { ResourceModelService } from "@models/services/ResourceService";
import { HttpClient } from "@services/http-client";
import { URLUtils } from "@utils/url";

export class ResourceService {
  private httpClient: AxiosInstance;
  private path = "/admin/resources";
  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient;
  }
  async get(
    query?: ResourceModelService.QueryParams
  ): Promise<ResourceModelService.getResourceResponse> {
    const response =
      await this.httpClient.get<ResourceModelService.getResourceResponse>(
        this.path + URLUtils.queryParser(query)
      );
    return response.data;
  }

  async getById(id: number): Promise<ResourceModelService.getByIdResourceResponse> {
    const response =
      await this.httpClient.get<ResourceModelService.getByIdResourceResponse>(
        this.path + `/${id}`
      );
    return response.data;
  }

  async post(resourceData: ResourceModelService.createResource): Promise<ResourceModelService.getByIdResourceResponse> {

    const response =
      await this.httpClient.post<ResourceModelService.getByIdResourceResponse>(
        this.path,
        resourceData
      );
    return response.data;
  }

  async update(resourceData: ResourceModelService.updateResource
  ): Promise<ResourceModelService.getByIdResourceResponse> {
    const response =
      await this.httpClient.put<ResourceModelService.getByIdResourceResponse>(
        this.path + `/${resourceData.id}`,
        resourceData
      );
    return response.data;
  }

  async delete(
    id: number
  ): Promise<ResourceModelService.getDeleteResourceResponse> {
    const response =
      await this.httpClient.delete<ResourceModelService.getDeleteResourceResponse>(
        this.path + `/${id}`
      );
    return response.data;
  }
}

export default new ResourceService(HttpClient);