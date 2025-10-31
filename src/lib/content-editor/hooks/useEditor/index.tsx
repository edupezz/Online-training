import { useContext } from "react";
import { EditorContext } from "../../context/editor-context";

const useEditor = () => {
  const { parentType, parentId } = useContext(EditorContext);
  return {
    parentType,
    parentId,
  };
};

export { useEditor };
