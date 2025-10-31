import { APIService } from "./ApiService";
import { StatusEnum } from "@models/Status";

export namespace CompanyService {

  export interface SAMLProps {
    key?: string,
    idp_entity_id?: string,
    idp_login_url?: string,
    idp_logout_url?: string,
    idp_x509_cert?: string,
    callback_url?: string,
    identity_id?: string,
    login_url?: string,
    logout_url?: string,
  }
  export interface Company {
    id: number;
    company_name: string;
    contact_first_name: string;
    contact_last_name: string;
    contact_email: string;
    contact_phone_number: string;
    status: CompanyStatus;
    counts: {
      learners?: number;
    }
    created_at: string;
    updated_at: string;
    auth_type: string;
    saml2: SAMLProps | null;
  }

  export type createCompanyInput = Omit<
    Company,
    "id" | "status" | "created_at" | "updated_at"
  >;

  export type CompanyStatus = {
    value: number;
    key: string;
    description: StatusEnum;
  };

  export type getCompanyResponse = APIService.APIResponse<Company[]>;
  export type getByIdCompanyResponse = APIService.APIResponse<Company>;
  export type QueryParams = APIService.APIQueryOptions<Company>;
}
