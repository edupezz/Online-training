import { Media } from "@models/Media";
import { APIService } from "./ApiService";

export namespace MediaService {
  export enum AttachType {
    MODULE = 1,
    LESSON = 2,
    COURSE = 3,
    BLOCK = 4,
  }
  export type updateMedia = {
    file_name: string;
    tags?: string[];
    attached?: number;
  };

  export type AttachMediaInput = {
    media_attachables_id: number;
    media_attachables_type: AttachType;
  };

  export type getDeleteMediaResponse = {
    message: string;
  };

  export type createMedia = {
    file: File;
    tags: string[];
  };
  export type getMediaResponse = APIService.APIResponse<Media.MediaFile[]>;
  export type getByIdMediaResponse = Media.MediaFile;
  export type QueryParams = APIService.APIQueryOptions<Media.MediaQuery>;
}
