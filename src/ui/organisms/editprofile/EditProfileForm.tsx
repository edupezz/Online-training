import { AdminUserServiceTypes } from "@models/services/AdminUserService";
import { Box, Button, Stack } from "@mui/material";
import { UseFormRegister } from "react-hook-form";
import { InputForm } from "@ui/atoms/InputForm";
interface EditProfileProps {
  onSubmit: () => void;
  register: UseFormRegister<AdminUserServiceTypes.OutputUser>;
  errors: { [key: string]: any };
  isSubmitting: boolean;
  isEdit?: boolean;
}
const ProfileForm = ({
  onSubmit,
  errors,
  isSubmitting,
  isEdit,
  register,
}: EditProfileProps) => {
  return (
    <Stack
      component={"form"}
      px="80px"
      py={"58px"}
      onSubmit={onSubmit}
      spacing={4}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <Box sx={{ width: "47%" }}>
          <InputForm
            error={errors}
            label="First name"
            {...register("first_name")}
          />
        </Box>
        <Box sx={{ width: "47%" }}>
          <InputForm
            error={errors}
            label="Last Name"
            {...register("last_name")}
          />
        </Box>
      </Box>
      <InputForm error={errors} label="Email" {...register("email")} />
      <InputForm
        error={errors}
        label="Current Password"
        type="password"
        {...register("current_password")}
      />
      <InputForm
        error={errors}
        label="New Password"
        type="password"
        {...register("password")}
      />
      <InputForm
        error={errors}
        label="Password Confirmation"
        type="password"
        {...register("password_confirmation")}
      />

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
        {isSubmitting ? "Updating" : "Save Changes"}
      </Button>
    </Stack>
  );
};

export { ProfileForm };
