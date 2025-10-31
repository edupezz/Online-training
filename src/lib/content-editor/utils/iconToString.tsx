import { renderToString } from "react-dom/server";
export function iconToString(iconElement: JSX.Element) {
  return renderToString(iconElement);
}
