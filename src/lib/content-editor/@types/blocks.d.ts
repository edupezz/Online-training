import { ContentSections } from "@models/Course/ContentSections";

import {
  SanitizerConfig,
  PasteEvent,
  API,
  BlockAPI,
  ConversionConfig,
  PasteConfig,
  OutputData,
} from "@editorjs/editorjs";
import {
  BlockToolConstructorOptions,
  BlockToolData,
  MoveEvent,
  ToolboxConfig,
  ToolConfig,
  BlockTool,
} from "@editorjs/editorjs/types/tools";

export type ComponentActions<T, CustomAction> = {
  updateStyles: (styles: ContentSections.BlockStyle) => void;
  getContent: () => Partial<T>;
  getToSave?: () => ContentSections.Section;
  setContent: (data: Partial<T>) => void;
  reset?: (data: Partial<T>) => void;
  onUpdate?: () => Promise<void>;
  onMove?: () => Promise<void>;
  updateContentByKey?: (key: any, content: any) => void;
} & CustomAction;

export type ComponentRef<
  ContentType extends keyof ContentSections.ContentSectionsBase = "",
  CustomAction = {}
> = {
  lesson_id?: number;
  actions: ComponentActions<
    ContentSections.ContentSectionsBase[ContentType]["data"],
    CustomAction
  >;
  data: Partial<ContentSections.ContentSectionsBase[ContentType]["data"]>;
};

type BlockComponentIcon = {
  icon: string;
  title: string;
};

export type BlockToolConfig<
  D extends BlockToolData = BlockToolData<{}>,
  C extends ToolConfig = ToolConfig<{}>
> = {
  api: API;
  data?: D;
  config?: C;
  block?: BlockAPI;
  readOnly?: boolean;
};

export interface BlockComponent extends BlockTool {
  CSS: { [keys: string]: string };
  readOnly: boolean;
  nodes: { [key: string]: Node | null };

  updateStyles(styles: ContentSections.BlockStyle): void;
}

export type EditorBlock = Omit<ContentSections.Section, "data"> & {
  id: string;
  data: ContentSections.Section["data"];
};

export type EditorData = {
  time: number;
  blocks: EditorBlock[];
  version?: string;
};
