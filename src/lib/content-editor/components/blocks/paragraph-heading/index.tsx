import { BlockToolData, SanitizerConfig, ToolConfig } from "@editorjs/editorjs";
import { ContentSections } from "@models/Course/ContentSections";

import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "@lib/content-editor/utils/iconToString";
import { createRoot } from "react-dom/client";
import { BlockBase } from "../base-blocks";
import {
  ParagraphWithHeadingElementNode,
  ParagraphWithHeadingElementRef,
} from "./paragraph-heading-component";
import { BlockParagraphWithHeadingIcon } from "@ui/icons/block-icons/block-paragraph-with-heading-icon";

type ParagraphHeadingData = BlockToolData<
  Partial<ContentSections.ParagraphWithHeading["data"]>
>;

type ParagraphHeadingConfig = ToolConfig<{
  data?: ContentSections.Statment["data"];
}>;

export class ParagraphHeadingBlock extends BlockBase<
  ParagraphHeadingData,
  ParagraphHeadingConfig,
  ParagraphWithHeadingElementRef
> {
  static get toolbox() {
    return {
      icon: iconToString(<BlockParagraphWithHeadingIcon />),
      title: "paragraph-heading",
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
  constructor(
    config: BlockToolConfig<ParagraphHeadingData, ParagraphHeadingConfig>
  ) {
    super(config, { wrapper: "paragraph-heading-block" });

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
      <ParagraphWithHeadingElementNode
        data={this.data!}
        ref={(e: any) => {
          this.nodeRef = e;
        }}
      />
    );
    return this.nodes.holder!;
  }
}
