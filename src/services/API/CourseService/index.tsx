import { CourseServiceTypes } from "@models/services/CourseService";
import { HttpClient } from "@services/http-client";
import { URLUtils } from "@utils/url";
import { AxiosInstance } from "axios";

export class CourseService {
  private httpClient: AxiosInstance;
  private path = "/courses";
  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient;
  }

  async create(course: CourseServiceTypes.createCourseInput) {
    const response =
      await this.httpClient.post<CourseServiceTypes.createCourseOutput>(
        this.path,
        course
      );
    return response.data;
  }
  async update(id: number, course: CourseServiceTypes.updateCourseInput) {
    const response =
      await this.httpClient.patch<CourseServiceTypes.getByIdCourseResponse>(
        this.path + `/${id}`,
        course
      );
    return response.data;
  }

  async getbyId(id: number) {
    const response =
      await this.httpClient.get<CourseServiceTypes.getByIdCourseResponse>(
        this.path + `/${id}`
      );
    if (!response.data) throw Error("Course not found");
    return response.data;
  }

  async getBlocks(id: number) {
    const response = await this.httpClient.get<CourseServiceTypes.GetCourse>(
      this.path + `/${id}/blocks`
    );
    return response.data;
  }

  async get(
    query?: CourseServiceTypes.QueryParams
  ): Promise<CourseServiceTypes.getCourseResponse> {
    const response =
      await this.httpClient.get<CourseServiceTypes.getCourseResponse>(
        this.path + URLUtils.queryParser(query)
      );
    return response.data;
  }

  async delete(
    id: number
  ): Promise<CourseServiceTypes.getDeleteCourseResponse> {
    const response =
      await this.httpClient.delete<CourseServiceTypes.getDeleteCourseResponse>(
        this.path + `/${id}`
      );
    return response.data;
  }

  async getLessons(
    id: number
  ): Promise<CourseServiceTypes.getCourseLessonsOutput> {
    const response =
      await this.httpClient.get<CourseServiceTypes.getCourseLessonsOutput>(
        this.path + `/${id}/lessons`
      );
    return response.data;
  }

  async updateStatus({
    id,
    status,
  }: CourseServiceTypes.updateStatusCourse): Promise<CourseServiceTypes.getByIdCourseResponse> {
    const response =
      await this.httpClient.patch<CourseServiceTypes.getByIdCourseResponse>(
        this.path + `/${id}`,
        { status }
      );
    return response.data;
  }
}

export default new CourseService(HttpClient);
