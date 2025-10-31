import { HTMLAttributes } from "react";
import { Progress } from "./styles";

interface LoadingProps extends HTMLAttributes<HTMLProgressElement> {
  value?: number;
  max?: number;
}

const Loading = ({ max, ...rest }: LoadingProps) => {
  return <Progress {...rest} max={max ?? 100}></Progress>;
};

export { Loading };
