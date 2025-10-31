import { SanitizerConfig, BlockAPI, API } from "@editorjs/editorjs";
import {
  BlockToolData,
  MoveEvent,
  ToolConfig,
} from "@editorjs/editorjs/types/tools";
import { ContentSections } from "@models/Course/ContentSections";
import {
  BlockComponent,
  BlockToolConfig,
  ComponentRef,
} from "@lib/content-editor/@types/blocks";
import { EventEmitter } from "./EventEmiter";
import BlockService from "@services/API/BlockService";
import { useHandlerError } from "@utils/useHadlerError";

type CSSClasses = { wrapper: string; [keys: string]: string };
type BlockNodes = { holder: HTMLElement | null; [key: string]: Node | null };

class BlockBase<
  DataType = BlockToolData<{
    id?: number | string;
  }>,
  ConfigType extends ToolConfig<{
    data?: DataType;
  }> & {
    group?: ContentSections.ContentGroup;
    type?: keyof ContentSections.ContentSectionsBase;
  } = ToolConfig<{
    data?: DataType;
  }> & {
    group?: ContentSections.ContentGroup;
    type?: keyof ContentSections.ContentSectionsBase;
  },
  ElementRefType extends ComponentRef | null = ComponentRef
> implements BlockComponent
{
  CSS: CSSClasses;
  readOnly: boolean;
  nodes: BlockNodes;
  api: API;
  data?: DataType;
  config?: ConfigType;
  block?: BlockAPI;
  nodeRef?: ElementRefType | null;
  dbId?: number;
  currentIndex: number | null = null;
  group?: ContentSections.ContentGroup;
  type?: keyof ContentSections.ContentSectionsBase;
  private eventEmitter: EventEmitter;
  private isSaving: boolean = false;
  constructor(
    {
      api,
      block,
      config,
      data,
      readOnly,
    }: BlockToolConfig<DataType, ConfigType>,
    cssClasses: CSSClasses
  ) {
    this.api = api;
    this.readOnly = readOnly ?? false;
    this.data = data;
    this.config = config;
    this.block = block;
    this.CSS = cssClasses;
    this.group = config?.group;
    this.type = config?.type;

    this.nodes = {
      holder: null,
    };

    if (this.block?.id && !isNaN(Number(this.block?.id)))
      this.dbId = Number(this.block.id);
    if (Object.keys(data ?? {}).length < 1) {
      this.data = config?.data ?? ({} as DataType);
    }

    this.eventEmitter = new EventEmitter(["updated"]);
  }

  updateStyles(styles: ContentSections.BlockStyle) {
    if (this.nodeRef) this.nodeRef?.actions.updateStyles(styles);
  }

  getDbId(fn: (id?: number) => void) {
    fn(this.dbId);
  }

  updateData(data: Partial<DataType>) {
    if (this.nodeRef) {
      this.nodeRef?.actions.setContent(data);
      this.block?.dispatchChange();
    }
  }
  updateByKey({ key, content }: { key: any; content: any }) {
    if (this.nodeRef && this.nodeRef?.actions.updateContentByKey) {
      this.nodeRef?.actions.updateContentByKey(key as any, content);
      this.block?.dispatchChange();
    }
  }

  watch(fn: (data: DataType | null) => void) {
    if (!this.nodeRef) return () => {};
    fn(this.nodeRef.actions.getContent() as DataType);
    return this.eventEmitter.subscribe("updated", fn);
  }
  clearWatch(fn: (data: DataType | null) => void) {
    this.eventEmitter.unsubscribe("updated", fn);
  }

  async updateOnDatabase() {
    if (this.isSaving || !this.dbId) return;
    try {
      this.isSaving = true;

      const data = this.getDataToSave();
      if (!data) return;
      this.currentIndex =
        this.api.blocks.getBlockIndex(this.block?.id as string) + 1;
      await BlockService.update(this.dbId, {
        ...(data as unknown as any),
        order: this.currentIndex,
      });
    } catch (error) {
      useHandlerError(error);
    } finally {
      this.isSaving = false;
    }
  }
  async create() {
    if (this.isSaving || this.dbId) return;
    try {
      this.isSaving = true;

      const data = this.getDataToSave();

      if (!data) return;
      this.currentIndex =
        this.api.blocks.getBlockIndex(this.block?.id as string) + 1;

      const { id, ...rest } = data;
      const response = await BlockService.create({
        ...(rest as unknown as any),
        order: this.currentIndex,
      });
      this.dbId = response.data.id as number;
    } catch (error) {
      useHandlerError(error);
    } finally {
      this.isSaving = false;
    }
  }
  getDataToSave() {
    if (this.nodeRef && this.nodeRef.lesson_id != null) {
      const lesson_id = this.nodeRef.lesson_id;
      const data = (this.data = {
        ...this.data,
        ...this.nodeRef.actions.getContent(),
      } as DataType);
      return {
        id: this.dbId,
        lesson_id,
        data,
        type: this.type,
        group: this.group,
      };
    }
  }
  async save() {
    if (this.nodeRef) {
      this.data = {
        ...this.nodeRef.actions.getContent(),
      } as DataType;
      this.currentIndex = this.api.blocks.getBlockIndex(
        this.block?.id as string
      );
      if (this.dbId === undefined) await this.create();
    }
    return this.data;
  }

  sanitize?: SanitizerConfig | undefined;

  // renderSettings?(): HTMLElement {
  //   throw new Error("Method not implemented.");
  // }

  validate(blockData: any): boolean {
    return true;
  }

  // merge?(blockData: any): void {
  //   throw new Error("Method not implemented.");
  // }

  async removed() {
    if (!this.dbId) return;
    const data = this.getDataToSave();
    if (data?.lesson_id) {
      await BlockService.delete(this.dbId as number);
    }
  }
  // rendered?(): void {
  //   const id = this.block?.id;
  //   if (id && isNaN(Number(id))) this.api.blocks.update(id, { id: this });
  // }

  async updateId(id: number) {
    if (isNaN(Number(id)))
      this.api.blocks.update(this.block?.id!, { id, data: this.data });
  }

  async updated() {
    if (this.nodeRef) {
      await this.updateOnDatabase();
      this.eventEmitter.emit("updated", this.nodeRef?.actions.getContent());
    }
  }

  async moved?(event: MoveEvent) {
    if (this.nodeRef) {
      this.updateOnDatabase();
    }
  }
  render(): HTMLElement {
    throw new Error("Method not implemented.");
  }
}

export { BlockBase };
