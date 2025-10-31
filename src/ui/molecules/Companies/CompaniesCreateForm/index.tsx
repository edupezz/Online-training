import React, { useCallback } from "react";
import { Add } from "@mui/icons-material";
import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { PageHeader } from "@ui/atoms/PageHeader";
import { CompanyService } from "@models/services/CompanyService";

import { yup } from "@helper/validator/yup";
import { CompanyForm } from "@ui/molecules/CompanyForm";
import CompaniesService from "@services/API/Companies";
import { useHandlerError } from "@utils/useHadlerError";
import { useToast } from "@hooks/useToast";
import { slugFormatter } from "@utils/slugFormatter";

const schema = yup.object({
  auth_type: yup.string().required(),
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

const CompaniesCreateForm: React.FC = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CompanyService.createCompanyInput>({
    resolver: yupResolver(schema),
  });

  const sendCreateCompanyForm = useCallback(
    async (company: CompanyService.createCompanyInput) => {
      try {
        const newCompany = {
          ...company,
          saml2: company.auth_type === 'none' ? null : {...company.saml2, key: slugFormatter(company.company_name)}
        }
        await CompaniesService.create(newCompany);
        toast({
          title: "Success!",
          message: "Company created",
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
        title="Add company"
        titleIcon={<Add fontSize="large" />}
        p="40px"
        mb={"68px"}
      />
      <CompanyForm
        onSubmit={handleSubmit(sendCreateCompanyForm)}
        register={register}
        errors={errors}
        isSubmitting={isSubmitting}
        SSODefaultValue='none'
      />
    </Box>
  );
};

export { CompaniesCreateForm };
