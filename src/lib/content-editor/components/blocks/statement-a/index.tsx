import { BlockToolData, SanitizerConfig, ToolConfig } from "@editorjs/editorjs";
import { ContentSections } from "@models/Course/ContentSections";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "@lib/content-editor/utils/iconToString";
import { createRoot } from "react-dom/client";
import { BlockBase } from "../base-blocks";
import {
  StatementBElementNode,
  StatementAElementRef,
} from "./statement-a-component";
import { BlockStatementAIcon } from "@ui/icons/block-icons/block-statement-a";

type StatementAData = BlockToolData<Partial<ContentSections.Statment["data"]>>;

type StatementAConfig = ToolConfig<{
  data?: ContentSections.Statment["data"];
}>;

export class StatementABlock extends BlockBase<
  StatementAData,
  StatementAConfig,
  StatementAElementRef
> {
  static get toolbox() {
    return {
      icon: iconToString(<BlockStatementAIcon />),
      title: "Statement A",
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
  constructor(config: BlockToolConfig<StatementAData, StatementAConfig>) {
    super(config, { wrapper: "statement-b-block" });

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
      <StatementBElementNode
        data={this.data!}
        ref={(e: any) => {
          this.nodeRef = e;
        }}
      />
    );
    return this.nodes.holder!;
  }
}
