export namespace Media {
  export type MediaFile = {
    id?: number;
    file_name: string;
    bucket_url: string;
    file_extension: string;
    file_size: number;
    attached: boolean;
    user_id: number;
    url: string;
    created_at: string;
    updated_at: string;
    tags: string[];
  };

  export type MediaQuery = {
    file_name: string;
    file_extension: string;
    file_size: number;
    attached: boolean;
    created_at: string;
    updated_at: string;
    tags: string[];
  };
}
