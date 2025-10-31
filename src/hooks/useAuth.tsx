import { useContext, useMemo } from "react";
import { AuthContext } from "../context/AuthContext";

const useAuth = () => {
  const { login, logout, user, checkUser } = useContext(AuthContext);
  return useMemo(() => ({ login, logout, user, checkUser }), [user]);
};
export { useAuth };

export default useAuth;
