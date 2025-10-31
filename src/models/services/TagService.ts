import { APIService } from "./ApiService";

export namespace TagModelService {
  
  export type TagModel = {
    id: number,
    name: string,
    type: 'media' | 'user'
  };

  export type TagModelQuery = {
    id: number,
    name: string,
    types: 'media' | 'user'
  };

  export type getTagResponse = APIService.APIResponse<TagModel[]>;
  export type QueryParams = APIService.APIQueryOptions<TagModelQuery>;
}
