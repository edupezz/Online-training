import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, CircularProgress, Link } from "@mui/material";
import { InputForm } from "@ui/atoms/InputForm";
import { yup } from "@helper/validator/yup";
import useAuth from "@hooks/useAuth";
import { LoginFormsTemplate } from "@ui/templates/LoginFormsTemplate";
import { Stack } from "@mui/system";

type LoginData = { email: string; password: string };

const schema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().required(),
});

const LoginForm = () => {
  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
  } = useForm<LoginData>({ resolver: yupResolver(schema) });

  const navigate = useNavigate();
  const { login } = useAuth();

  const gotoForgotPassword = () => {
    navigate("/recover-password");
  };

  return (
    <LoginFormsTemplate onSubmit={handleSubmit(login("/admin/courses"))}>
      <InputForm
        error={errors}
        label="Username"
        {...register("email")}
        boxStyles={{ width: "100%" }}
      />
      <InputForm
        error={errors}
        type="password"
        label="Password"
        {...register("password")}
        boxStyles={{ width: "100%" }}
      />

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
          Login to Keirus admin
        </Button>
        <Link
          color={"#1903D1"}
          onClick={gotoForgotPassword}
          fontWeight={500}
          fontSize={"1rem"}
          mt={2}
          sx={{ cursor: "pointer" }}
        >
          Forgot password
        </Link>
      </Stack>
    </LoginFormsTemplate>
  );
};

export default LoginForm;
