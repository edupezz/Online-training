import { Button } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import useAuth from "@hooks/useAuth";
import { useToggle } from "@hooks/useToggle";
import { useCallback } from "react";

const Logout = () => {
  const { logout } = useAuth();
  const { value: isSubmitting, toggle: toggleIsSubmitting } = useToggle();

  const handlerLogout = useCallback(async () => {
    toggleIsSubmitting(true)();
    try {
      await logout();
    } catch (error) {
    } finally {
      toggleIsSubmitting(false)();
    }
  }, []);

  return (
    <Button
      startIcon={<LogoutIcon sx={{ fontSize: 40 }} />}
      sx={{ px: 4, py: 2, color: "#1903D1" }}
      onClick={handlerLogout}
      disabled={isSubmitting}
    >
      Log out
    </Button>
  );
};

export { Logout };
