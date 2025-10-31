import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { yupResolver } from "@hookform/resolvers/yup";

import { yup } from "@helper/validator/yup";
import AuthService from "@services/API/AuthService";
import { AuthServiceTypes } from "@models/services/AuthService";
import { InputForm } from "@ui/atoms/InputForm";
import { LoginFormsTemplate } from "@ui/templates/LoginFormsTemplate";
import { useHandlerError } from "@utils/useHadlerError";
import { AxiosError } from "axios";

const schema = yup.object({
  email: yup.string().email().required(),
  token: yup.string().required(),
  password: yup
    .string()
    .min(8)
    .matches(
      /(.*[a-z]|.*[A-Z])(.*[A-Z]|.*[a-z])/,
      "The password must contain at least one uppercase and one lowercase letter."
    )
    .required(),
  password_confirmation: yup
    .string()
    .oneOf([yup.ref("password"), null], "Passwords must match"),
});

const ResetForm = () => {
  const navigate = useNavigate();
  const { token } = useParams();
  const [searchParams] = useSearchParams();
  const [tokenError, setTokenError] = useState(false);

  const onSubmit = useCallback(
    async (data: AuthServiceTypes.resetPasswordInput) => {
      try {
        await AuthService.resetPassword(data);
        setTokenError(false)
      } catch (error: AxiosError | any) {
        if(error?.response?.data?.message === "This password reset token is invalid."){
          setTokenError(true)
        } else {
          useHandlerError(error);
          setTokenError(false);
        }
        throw Error();
      }
    },
    []
  );

  const goBack = useCallback(() => {
    navigate("/");
  }, []);

  const {
    register,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    handleSubmit,
  } = useForm<AuthServiceTypes.resetPasswordInput>({
    resolver: yupResolver(schema),
    defaultValues: { email: searchParams.get("email") ?? "", token: token },
  });

  if (isSubmitSuccessful)
    return (
      <LoginFormsTemplate spacing={4}>
        <Typography
          color="#188E47"
          fontWeight={700}
          fontSize="1.5rem"
          lineHeight={"1.875rem"}
        >
          New password confirmed successful !
        </Typography>
        <Typography fontSize={"1.25rem"} lineHeight={"1.875rem"}>
          Your new password has been successfully confirmed. You can now log in
          with your new password
        </Typography>
        <Button variant="contained" color="primary" fullWidth onClick={goBack}>
          Login
        </Button>
      </LoginFormsTemplate>
    );

  return (
    <LoginFormsTemplate onSubmit={handleSubmit(onSubmit)}>
      {tokenError ? (
        <>
          <Box
            sx={{
              color: "#6B7188",
              backgroundColor: "#EBEBEB",
              fontSize: "14px",
              borderRadius: "5px",
            }}
            p={1.8}
            mb={2}
          >
            Your token has been expired! Please try again by requesting a new link <Link relative={"route"} to="/recover-password">here</Link>.
          </Box>
          <Button variant="contained" color="primary" fullWidth onClick={goBack}>
            Login
          </Button>
        </>
      ) : (
        <>
        <Box
          sx={{
            color: "#6B7188",
            backgroundColor: "#EBEBEB",
            fontSize: "14px",
            borderRadius: "5px",
          }}
          p={1.8}
          mb={2}
        >
          Your password must contain 8 character including a number and a upper
          case letter
        </Box>
        <InputForm
          label="Choose a password"
          error={errors}
          boxStyles={{ width: "100%" }}
          type="password"
          {...register("password")}
        />
        <InputForm
          label="Confirm password"
          error={errors}
          type="password"
          boxStyles={{ width: "100%" }}
          {...register("password_confirmation")}
        />
        <Box width={"100%"} pt={2}>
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
            Create password
          </Button>
        </Box>
        </>
      )}
    </LoginFormsTemplate>
  );
};

export default ResetForm;
