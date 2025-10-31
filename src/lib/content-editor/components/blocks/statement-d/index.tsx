import { BlockToolData, SanitizerConfig, ToolConfig } from "@editorjs/editorjs";
import { ContentSections } from "@models/Course/ContentSections";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "@lib/content-editor/utils/iconToString";
import { createRoot } from "react-dom/client";
import { BlockBase } from "../base-blocks";
import {
  StatementDElementNode,
  StatementDElementRef,
} from "./statement-d-component";
import { QuoteIcon } from "@ui/icons/QuoteIcon";

type StatementDData = BlockToolData<Partial<ContentSections.Statment["data"]>>;

type StatementDConfig = ToolConfig<{
  data?: ContentSections.Statment["data"];
}>;

export class StatementDBlock extends BlockBase<
  StatementDData,
  StatementDConfig,
  StatementDElementRef
> {
  static get toolbox() {
    return {
      icon: iconToString(<QuoteIcon />),
      title: "Statement D",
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
  constructor(config: BlockToolConfig<StatementDData, StatementDConfig>) {
    super(config, { wrapper: "statement-d-block" });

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
      <StatementDElementNode
        data={this.data!}
        ref={(e: any) => {
          this.nodeRef = e;
        }}
      />
    );
    return this.nodes.holder!;
  }
}
