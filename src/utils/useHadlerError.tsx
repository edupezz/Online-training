import { useToast } from "@hooks/useToast";
import { AxiosError } from "axios";
interface useHandlerErrorProps {
  title?: string;
}

type APIError = {
  message: string;
  errors: { [key: string]: string[] };
};

export const useHandlerError = (error: any, options?: useHandlerErrorProps) => {
  const toast = useToast();

  if ((error as AxiosError).isAxiosError && (error as AxiosError)?.response) {
    if (
      Object.hasOwn((error as AxiosError).response?.data as APIError, "errors")
    ) {
      const { errors } = (error as AxiosError).response?.data as APIError;
      for (const key in errors) {
        if (Object.prototype.hasOwnProperty.call(errors, key)) {
          errors[key].forEach((message) => {
            toast({
              title: options?.title ?? key,
              message: message as string,
              type: "error",
            });
          });
        }
      }
      return;
    }
    const { message } = (error as AxiosError).response?.data as APIError;
    toast({ title: options?.title, message: message as string, type: "error" });
    return;
  }
  toast({
    title: options?.title,
    message: error.message as string,
    type: "error",
  });
};
