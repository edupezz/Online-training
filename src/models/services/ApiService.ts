export namespace APIService {
  type ResponseLinks = {
    first: string;
    last: string;
    prev: string;
    next: string;
  };
  type APIMetaDataLink = {
    url: string;
    label: string;
    active: boolean;
  };
  export type APIMetaData = {
    current_page: number;
    from: number;
    last_page: number;
    links: APIMetaDataLink[];
    path: string;
    per_page: number;
    to: number;
    total: number;
  };

  type QueryOrderDirection = "asc" | "desc";
  export type APIQueryOptions<T> = Partial<
    {
      per_page: number;
      perPage: number;
      page: number;
      search: string;
      orderDirection: QueryOrderDirection;
      orderBy: keyof T;
    } & {
      [key in keyof T as `filters[${Lowercase<string & key>}]`]: T[key];
    } & {
      [key in keyof T as `filters[${Lowercase<string & key>}][]`]: T[key];
    }
  >;

  export type APIResponse<T, OPITIONAL = {}> = {
    data: T;
    meta: APIMetaData;
    links: ResponseLinks;
  } & OPITIONAL;
}
