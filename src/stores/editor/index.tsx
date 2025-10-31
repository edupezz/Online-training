import { subscribeWithSelector } from "zustand/middleware";
import create from "zustand";
import EditorJS, {
  BlockAPI,
  ToolConstructable,
  ToolSettings,
} from "@editorjs/editorjs";
import { EditorData } from "@lib/content-editor/@types/blocks";
import { ContentEditorTypes } from "@lib/content-editor/@types/editor";
import { EditorTools } from "@lib/content-editor/components/blocks";

const getTools = (
  activeTools: ContentEditorTypes.BlockToolskey[] | string = [
    "video",
    "accordion",
    "image-centered",
  ]
) => {
  if (activeTools === "all" || typeof activeTools === "string")
    return EditorTools;
  const tools = {} as ContentEditorTypes.EditorTools;
  tools["alignmentTune"] = EditorTools["alignmentTune"];
  tools["paragraph"] = EditorTools["paragraph"];
  for (const key of activeTools) {
    //@ts-ignore
    tools[key] = EditorTools[key];
  }

  return tools as {
    [toolName: string]: ToolConstructable | ToolSettings;
  };
};

export type EditorStore = {
  editor: EditorJS | null;
  content: EditorData | null;
  setEditor: (editor: EditorJS) => void;
  destroy: () => void;
  updateContent: (content: any) => void;
  getBlockByID: (id: string) => BlockAPI | null;
  getBlockDataByID: (id: string) => any;
  addBlock: (type: string, data?: any) => void;
  updateBlockByID: (id: string, data?: any) => any;
  init: (
    nodeId: string,
    tools: ContentEditorTypes.BlockToolskey[] | "all",
    content?: any
  ) => void;
  isStarting: boolean;
};

export const useEditorStore = create(
  subscribeWithSelector<EditorStore>((set, get) => ({
    editor: null,
    content: null,
    isStarting: false,
    init: (id, tools, content) => {
      const isStarting = get().isStarting;

      if (isStarting) return;
      set({ isStarting: true });
      if (content) set({ content });

      const editor = new EditorJS({
        minHeight: 0,
        defaultBlock: "paragraph",
        holder: id,
        //@ts-ignore
        data: get().content,
        onReady: () => {
          set({ isStarting: false, editor });
        },
        onChange: async (api) => {
          const content = await api.saver.save();
          //@ts-ignore
          set({ content });
        },
        autofocus: true,
        inlineToolbar: true,
        tools: getTools(tools),
      });
    },
    setEditor: (editor) => {
      set({ editor: editor });
    },
    updateContent: (content) => {
      set({ content });
    },
    getBlockByID: (id) => {
      const editor = get().editor;
      if (editor) {
        return editor.blocks.getById(id);
      }
      return null;
    },
    getBlockDataByID: (id) => {
      const content = get().content;
      if (content) {
        const blockFinded = content.blocks.find(
          (block: any) => block.id === id
        );
        if (blockFinded) return blockFinded.data;
      }
    },
    updateBlockByID: (id, data) => {
      const editor = get().editor;
      if (editor) {
        return editor.blocks.update(id, data);
      }
    },
    addBlock: (type: string, data?: any) => {
      const editor = get().editor;
      if (editor) {
        editor.blocks.insert(type, data);
      }
    },
    destroy: () => {
      const editor = get().editor;
      if (editor?.destroy) {
        editor.destroy();
        set({ editor: null, content: null });
      }
    },
  }))
);
