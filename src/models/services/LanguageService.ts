import { Language } from "@models/Language";
import { APIService } from "@models/services/ApiService";

export namespace LanguageServiceTypes {
  export type LanguageQuery = APIService.APIQueryOptions<Language.LanguageType>;
  export type get = APIService.APIResponse<Language.LanguageType[]>;
}
