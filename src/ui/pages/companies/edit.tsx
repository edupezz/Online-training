import { useCallback, useEffect } from "react";
import { Edit } from "@mui/icons-material";
import { Box, CircularProgress } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { PageHeader } from "@ui/atoms/PageHeader";
import { CompanyService } from "@models/services/CompanyService";

import { yup } from "@helper/validator/yup";
import { CompanyForm } from "@ui/molecules/CompanyForm";
import CompaniesService from "@services/API/Companies";
import { useToast } from "@hooks/useToast";
import { useHandlerError } from "@utils/useHadlerError";
import { useOnce } from "@hooks/useOnce";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { slugFormatter } from "@utils/slugFormatter";

const schema = yup.object({
  company_name: yup.string().required(),
  contact_first_name: yup.string().required(),
  contact_last_name: yup.string().required(),
  contact_email: yup.string().email().required(),
  contact_phone_number: yup
    .string()
    .min(9)
    .required(),
  saml2: yup.object().when('auth_type', {
    is: 'saml2',
    then: yup.object({
      idp_entity_id: yup.string().required(),
      idp_login_url: yup.string().url("Must be a URL").required(),
      idp_logout_url: yup.string().url("Must be a URL").required(),
      idp_x509_cert: yup.string().required(),
    }),
    otherwise: yup.object().nullable().default({})
  }).nullable().default({})
});

const CompaniesEdit = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { id } = useParams();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    getValues
  } = useForm<CompanyService.createCompanyInput>({
    resolver: yupResolver(schema),
  });

  const getCompany = useCallback(async () => {
    try {
      const response = await CompaniesService.getById(Number(id));
      const { status, ...company } = response.data;
      reset({
        ...company,
        auth_type: company.auth_type || 'none'
      });
    } catch (error) {
      useHandlerError(error);
      navigate(-1);
    } finally {
    }
  }, []);
  const { call: callGetCompany, isCalling } = useOnce(getCompany);

  useEffect(() => {
    callGetCompany();
  }, []);

  const sendEditCompanyForm = useCallback(
    (id: number) => async (company: CompanyService.createCompanyInput) => {
      try {
        const newCompany = {
          ...company,
          saml2: company.auth_type === 'none' ? null : {...company.saml2, key: slugFormatter(company.company_name)}
        }
        await CompaniesService.update(id, newCompany);
        toast({
          title: "Success!",
          message: "Company updated",
          type: "success",
        });
        navigate(-1);
      } catch (error) {
        useHandlerError(error);
      }
    },
    []
  );

  return (
    <Box mb={2}>
      <PageHeader
        title="Edit company"
        titleIcon={<Edit fontSize="large" />}
        p="40px"
        mb={"68px"}
      />
      {(!watch("company_name") && <LoadingBox />) || (
        <CompanyForm
          onSubmit={handleSubmit(sendEditCompanyForm(Number(id)))}
          register={register}
          errors={errors}
          isSubmitting={isSubmitting}
          isEdit
          SSODefaultValue={watch('auth_type') || 'none'}
        />
      )}
    </Box>
  );
};

export { CompaniesEdit };
