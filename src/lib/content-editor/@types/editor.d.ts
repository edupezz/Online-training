import { ToolConstructable, ToolSettings } from "@editorjs/editorjs";
import { ContentSections } from "@models/Course/ContentSections";

export namespace ContentEditorTypes {
  export type TuneToolskey = "alignmentTune";
  export type BlockToolskey = keyof ContentSections.ContentSectionsBase;
  export type EditorToolsKey = BlockToolskey | TuneToolskey | "header";
  export type EditorTools = Partial<{
    [key in EditorToolsKey]: (ToolConstructable | ToolSettings) & {
      inlineToolbar?: boolean;
      config?: {
        data?: Partial<ContentSections.ContentSectionsBase[key]["data"]>;
        group: ContentSections.ContentGroup;
        type: keyof ContentSections.ContentSectionsBase;
      };
    };
  }>;
  export type ToolsList = EditorToolsKey[];
}
