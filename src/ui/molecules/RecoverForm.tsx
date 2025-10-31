import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Alert, Button, CircularProgress, Link } from "@mui/material";

import AuthService from "@services/API/AuthService";
import { yup } from "@helper/validator/yup";
import { useHandlerError } from "@utils/useHadlerError";
import { InputForm } from "@ui/atoms/InputForm";
import { LoginFormsTemplate } from "@ui/templates/LoginFormsTemplate";
import { Stack } from "@mui/system";

const schema = yup.object({
  email: yup.string().email().required(),
});

const RecoverForm = () => {
  const navigate = useNavigate();

  const {
    register,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    handleSubmit,
  } = useForm<{ email: string }>({ resolver: yupResolver(schema) });

  const goBack = useCallback(() => {
    navigate("/");
  }, []);

  const sendRecoverForm = async (data: { email: string }) => {
    try {
      await AuthService.forgotPassword(data);
    } catch (error) {
      useHandlerError(error);
    }
  };
  return (
    <LoginFormsTemplate onSubmit={handleSubmit(sendRecoverForm)}>
      <InputForm
        label="Email address"
        error={errors}
        boxStyles={{ width: "100%" }}
        {...register("email")}
      />

      {isSubmitSuccessful && (
        <Alert>
          You will receive an email with instructions if your email is in the
          system.
        </Alert>
      )}
      <Stack pt={2} width="100%" alignItems={"center"} spacing={2}>
        <Button
          variant="contained"
          color="primary"
          fullWidth
          type="submit"
          disabled={isSubmitting}
          endIcon={
            isSubmitting && (
              <CircularProgress sx={{ color: "#F1BF24" }} size={"1rem"} />
            )
          }
        >
          Reset password
        </Button>

        <Link
          color={"#1903D1"}
          onClick={goBack}
          fontWeight={500}
          fontSize={"1rem"}
          mt={2}
          sx={{ cursor: "pointer" }}
        >
          Back to login
        </Link>
      </Stack>
    </LoginFormsTemplate>
  );
};

export default RecoverForm;
