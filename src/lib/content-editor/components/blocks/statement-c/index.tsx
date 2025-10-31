import { BlockToolData, SanitizerConfig, ToolConfig } from "@editorjs/editorjs";
import { ContentSections } from "@models/Course/ContentSections";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "@lib/content-editor/utils/iconToString";
import { createRoot } from "react-dom/client";
import { BlockBase } from "../base-blocks";
import {
  StatementCElementNode,
  StatementCElementRef,
} from "./statement-c-component";
import { BlockStatementCIcon } from "@ui/icons/block-icons/block-statement-c";

type StatementCData = BlockToolData<Partial<ContentSections.Statment["data"]>>;

type StatementCConfig = ToolConfig<{
  data?: ContentSections.Statment["data"];
}>;

export class StatementCBlock extends BlockBase<
  StatementCData,
  StatementCConfig,
  StatementCElementRef
> {
  static get toolbox() {
    return {
      icon: iconToString(<BlockStatementCIcon />),
      title: "Statement C",
    };
  }
  static get pasteConfig(): false {
    return false;
  }
  static get isReadOnlySupported() {
    return true;
  }
  static get sanitize(): SanitizerConfig {
    return {};
  }
  constructor(config: BlockToolConfig<StatementCData, StatementCConfig>) {
    super(config, { wrapper: "statement-c-block" });

    if (!this.data || Object.keys(this.data).length < 1) {
      this.data = this.config?.data;
    }
  }

  validate(blockData: any): boolean {
    return true;
  }
  render(): HTMLElement {
    const wrapper = document.createElement("div");
    this.nodes.holder = wrapper;
    this.nodes.holder!.classList.add(this.CSS.wrapper);
    createRoot(this.nodes.holder!).render(
      <StatementCElementNode
        data={this.data!}
        ref={(e: any) => {
          this.nodeRef = e;
        }}
      />
    );
    // this.eventBind();
    return this.nodes.holder!;
  }
}
