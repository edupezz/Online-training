import { useAuth } from "@hooks/useAuth";
import { Navigate, useLocation } from "react-router-dom";
import { ReactNode, useEffect } from "react";

type RouterProtector = {
  children: ReactNode;
};

const RouterProtector = ({ children }: RouterProtector) => {
  const { pathname } = useLocation();
  const { user, checkUser } = useAuth();
  useEffect(() => {
    user && checkUser();
  }, [pathname]);

  if (!user) {
    return <Navigate to="/login" />;
  }
  return <>{children}</>;
};

export { RouterProtector };
