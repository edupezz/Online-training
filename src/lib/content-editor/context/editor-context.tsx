import { ReactNode, createContext } from "react";

type EditorBlockTypes = "header";

export type EditorContext = {
  parentType: "course" | "lesson";
  parentId?: number;
};

export const EditorContext = createContext<EditorContext>({} as EditorContext);

export type EditorContextProviderProps = {
  children: ReactNode | ReactNode[];
  parentType: "course" | "lesson";
  parentId?: number;
};

const EditorContextProvider = ({
  children,
  parentType,
  parentId,
}: EditorContextProviderProps) => {
  return (
    <EditorContext.Provider
      value={{
        parentType,
        parentId,
      }}
    >
      {children}
    </EditorContext.Provider>
  );
};

export { EditorContextProvider };

export default EditorContextProvider;
