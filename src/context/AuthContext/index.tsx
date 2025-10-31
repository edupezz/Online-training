import { createContext, ReactNode, useCallback, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import AuthService from "@services/API/AuthService";
import { AuthServiceTypes } from "@models/services/AuthService";
import { useToast } from "@hooks/useToast";
import { useHandlerError } from "@utils/useHadlerError";
import AdminUserService from "@services/API/AdminUserService";
interface AuthContextProps {
  user: AuthServiceTypes.User | null;
  login: (
    page?: string
  ) => (user: { email: string; password: string }) => Promise<void>;
  logout: () => Promise<void>;
  checkUser: () => Promise<void>;
}
export const AuthContext = createContext<AuthContextProps>(
  {} as AuthContextProps
);

interface AuthContextProviderProps {
  children: ReactNode | ReactNode[];
}
const AuthContextProvider = ({ children }: AuthContextProviderProps) => {
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<AuthServiceTypes.User | null>(() => {
    const userLocal = localStorage.getItem("user");
    if (userLocal) return JSON.parse(userLocal);
    return;
  });

  const login = useCallback(
    (page?: string) =>
      async ({ email, password }: { email: string; password: string }) => {
        try {
          const user = await AuthService.login({ email, password });
          toast({
            message: `Welcome ${user.last_name} !` as string,
            type: "success",
          });

          setUser(user);
          localStorage.setItem("user", JSON.stringify(user));
          page && navigate(page);
        } catch (error) {
          useHandlerError(error, { title: "Login" });
        }
      },
    []
  );

  const logout = useCallback(async () => {
    try {
      await AuthService.logout();
    } catch (error) {
      useHandlerError(error, { title: "Logout" });
    } finally {
      localStorage.removeItem("user");
      setUser(null);
      navigate("/login");
    }
  }, []);

  const checkUser = useCallback(async () => {
    try {
      const user = await AdminUserService.me();
      setUser(user);
      localStorage.setItem("user", JSON.stringify(user));
    } catch (error) {
      logout();
    }
  }, [location, logout]);

  return (
    <AuthContext.Provider value={{ login, logout, user, checkUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContextProvider };
