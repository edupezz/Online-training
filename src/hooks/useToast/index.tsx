import { toast, TypeOptions } from "react-toastify";
import ToastWiget from "./toastWiget";

type useToastProps = {
  title?: string;
  message?: string;
  type: TypeOptions;
};
export const useToast = () => {
  return ({ title, message, type }: useToastProps) => {
    toast(
      (props) => (
        <ToastWiget title={title} message={message} type={type} {...props} />
      ),
      {
        type: type,
      }
    );
  };
};
