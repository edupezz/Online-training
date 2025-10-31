import { useContext, useMemo } from "react";
import { LayoutContext } from "../../context/LayoutContext/index";

const useLayoutContext = () => {
  const { toogleLayoutVisibilite, scrollTo, scrollToBottom } =
    useContext(LayoutContext);
  return useMemo(
    () => ({ toogleLayoutVisibilite, scrollTo, scrollToBottom }),
    [toogleLayoutVisibilite, scrollTo, scrollToBottom]
  );
};
export { useLayoutContext };
