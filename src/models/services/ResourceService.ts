import { Resource } from "@models/Resource";
import { APIService } from "./ApiService";

export namespace ResourceModelService {
  export type updateResource = {
    id: number;
    title: string;
    description: string;
    media_id: number;
  };

  export type getDeleteResourceResponse = {
    message: string;
  };

  export type createResource = Omit<updateResource, "id">;

  export type getResourceResponse = APIService.APIResponse<Resource[]>;
  export type getByIdResourceResponse = APIService.APIResponse<Resource>;
  export type QueryParams = APIService.APIQueryOptions<Resource>;
}
