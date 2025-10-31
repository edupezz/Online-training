import "./styles.css";
import { EditorData } from "./@types/blocks";
import EditorContextProvider from "./context/editor-context";
import { ContentSections } from "@models/Course/ContentSections";
import { ContentEditorTypes } from "./@types/editor";
import { useEffect } from "react";
import { useEditorStore } from "@stores/editor";
import { EditorJsComponent } from "./editorJs-component";
import { EditorMenu } from "./components/editor-menu";

type ContentEditorProps = {
  onChange?: (data: EditorData) => void;
  content: { blocks: ContentSections };
  parentType?: "course" | "lesson";
  parentId?: number;
  activeTools?: ContentEditorTypes.BlockToolskey[] | "all";
};

const ContentEditor = ({
  activeTools,
  onChange,
  content,
  parentType = "course",
  parentId,
}: ContentEditorProps) => {
  const updateContent = useEditorStore((state) => state.updateContent);
  useEffect(() => {
    updateContent(content);
  }, []);
  useEffect(() => {
    let unsubscribe: () => void = () => {};
    if (parentType === "course") {
      unsubscribe = useEditorStore.subscribe(
        (state) => state.content,
        (content) => {
          if (content) onChange && onChange(content);
        }
      );
    }
    return unsubscribe;
  }, []);

  return (
    <EditorContextProvider parentType={parentType} parentId={parentId}>
      <EditorMenu />
      <EditorJsComponent activeTools={activeTools} content={content} />
    </EditorContextProvider>
  );
};

export { ContentEditor };
