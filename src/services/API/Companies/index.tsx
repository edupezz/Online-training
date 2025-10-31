import { AxiosInstance } from "axios";
import { CompanyService } from "@models/services/CompanyService";
import { HttpClient } from "@services/http-client";
import { URLUtils } from "@utils/url";

export class CompaniesService {
  private httpClient: AxiosInstance;
  private path = "/admin/companies";
  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient;
  }
  async create(company: CompanyService.createCompanyInput) {
    const response = await this.httpClient.post(this.path, company);
    return response.data;
  }

  async get(
    query?: CompanyService.QueryParams
  ): Promise<CompanyService.getCompanyResponse> {
    const response =
      await this.httpClient.get<CompanyService.getCompanyResponse>(
        this.path + URLUtils.queryParser(query)
      );
    return response.data;
  }

  async getById(id: number): Promise<CompanyService.getByIdCompanyResponse> {
    const response =
      await this.httpClient.get<CompanyService.getByIdCompanyResponse>(
        this.path + `/${id}`
      );
    return response.data;
  }

  async update(
    id: number,
    company: CompanyService.createCompanyInput
  ): Promise<CompanyService.getByIdCompanyResponse> {
    const response =
      await this.httpClient.patch<CompanyService.getByIdCompanyResponse>(
        this.path + `/${id}`,
        company
      );
    return response.data;
  }

  async changeStatus(
    id: number,
    company: CompanyService.CompanyStatus
  ): Promise<CompanyService.getByIdCompanyResponse> {
    const data = {
      status: company.value === 0 ? 1 : 0
    }
    const response =
      await this.httpClient.patch<CompanyService.getByIdCompanyResponse>(
        this.path + `/${id}`,
        data
      );
    return response.data;
  }
}

export default new CompaniesService(HttpClient);
