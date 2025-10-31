import { useAuth } from "@hooks/useAuth";
import { Navigate, useOutlet } from "react-router-dom";

const PublicPagesLayout = () => {
  const { user } = useAuth();
  const outlet = useOutlet();
  if (user) {
    return <Navigate to="/admin" />;
  }
  return <>{outlet}</>;
};

export { PublicPagesLayout };
