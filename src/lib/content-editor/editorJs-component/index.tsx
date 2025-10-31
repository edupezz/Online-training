import { TextPreFormatted } from "@ui/molecules/Learning/TextPreFormatted";
import { useEffect, useId } from "react";
import EditorJS from "@editorjs/editorjs";
import { EditorData } from "../@types/blocks";
import { ContentEditorTypes } from "../@types/editor";
import { useEditorStore } from "@stores/editor";
import { ContentSections } from "@models/Course/ContentSections";

type EditorJsComponentProps = {
  activeTools?: ContentEditorTypes.BlockToolskey[] | "all";
  content: { blocks: ContentSections };
};

export type EditorJsComponentRef = {
  editor: EditorJS | null;
  data: EditorData;
};

const EditorJsComponent = ({
  content,
  activeTools,
}: EditorJsComponentProps) => {
  const initEditor = useEditorStore((state) => state.init);
  const destroy = useEditorStore((state) => state.destroy);
  const id = useId();
  useEffect(() => {
    initEditor(id, activeTools ?? "all", content);
    return destroy;
  }, []);

  return <TextPreFormatted id={id} py={2} px={"none"} width="100%" />;
};

export { EditorJsComponent };
