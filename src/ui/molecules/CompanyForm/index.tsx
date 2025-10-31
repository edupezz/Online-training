import { CompanyService } from "@models/services/CompanyService";
import { Button, Container, Paper, Stack } from "@mui/material";
import { InputForm } from "@ui/atoms/InputForm";
import { SelectForm } from "@ui/atoms/SelectForm";
import { TextareaForm } from "@ui/atoms/TextareaForm";
import { useState } from "react";
import { UseFormRegister } from "react-hook-form";

interface CompanyFormProps {
  onSubmit: () => void;
  register: UseFormRegister<CompanyService.createCompanyInput>;
  errors: { [key: string]: any };
  isSubmitting: boolean;
  isEdit?: boolean;
  SSODefaultValue: string;
}

const CompanyForm = ({
  onSubmit,
  errors,
  isSubmitting,
  isEdit,
  register,
  SSODefaultValue
}: CompanyFormProps) => {
  const [ssoValue, setSsoValue] = useState<any>(SSODefaultValue);
  return (
    <Container>
      <Paper sx={{ maxWidth: "716px", borderRadius: "0.625em", mx: "auto" }}>
        <Stack
          component={"form"}
          px="80px"
          py={"58px"}
          onSubmit={onSubmit}
          spacing={4}
        >
          <InputForm
            error={errors}
            label="Company name"
            {...register("company_name")}
          />
          <InputForm
            error={errors}
            label="First name"
            {...register("contact_first_name")}
          />
          <InputForm
            error={errors}
            label="Last name"
            {...register("contact_last_name")}
          />
          <InputForm
            error={errors}
            label="Email"
            {...register("contact_email")}
          />
          <InputForm
            error={errors}
            label="Phone"
            type="tel"
            {...register("contact_phone_number")}
          />
          <SelectForm
            {...register("auth_type")}
            label="SSO"
            error={errors}
            defaultValue={ssoValue}
            onChange={(e) => setSsoValue(e.target.value)}
            options={[
              {value: 'none', label: 'None'},
              {value: 'saml2', label: "SAML"}
            ]}
          />
          {ssoValue === 'saml2' && (
            <>
              <InputForm
                error={errors}
                label="Identification (Entity ID)"
                {...register("saml2.idp_entity_id")}
              />
              <InputForm
                error={errors}
                label="Login URL"
                {...register("saml2.idp_login_url")}
              />
              <InputForm
                error={errors}
                label="Logout URL"
                {...register("saml2.idp_logout_url")}
              />
              <TextareaForm
                error={errors}
                label="Certificate(Base64)"
                {...register("saml2.idp_x509_cert")}
                style={{ resize: "vertical" }}
              />
            </>
          )}
          <Button
            disabled={isSubmitting}
            type="submit"
            variant="contained"
            sx={{
              bgcolor: "#000",
              color: "#Fff",
              borderColor: "#000",
              fontSize: "1rem",
              lineHeight: "1.25rem",
              py: "22px",
              px: "23px",
              "&:hover": {
                bgcolor: "#464646",
                color: "#Fff",
              },
            }}
          >
            {isEdit ? "Update" : "Create company"}
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
};

export { CompanyForm };
