import { BlockToolData, SanitizerConfig, ToolConfig } from "@editorjs/editorjs";
import { ContentSections } from "@models/Course/ContentSections";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "@lib/content-editor/utils/iconToString";
import { createRoot } from "react-dom/client";
import { BlockBase } from "../base-blocks";
import {
  AttachmentElementNode,
  AttachmentElementRef,
} from "./attachment.component";
import { BlockAttachmentIcon } from "@ui/icons/block-icons/block-attachment";
import useEventListener from "@hooks/useEventListener";
import { Settings } from "@mui/icons-material";

type AttachmentData = BlockToolData<Partial<ContentSections.Statment["data"]>>;

type AttachmentConfig = ToolConfig<{
  data?: ContentSections.Statment["data"];
}>;

export class AttachmentBlock extends BlockBase<
  AttachmentData,
  AttachmentConfig,
  AttachmentElementRef
> {
  static get toolbox() {
    return {
      icon: iconToString(<BlockAttachmentIcon />),
      title: "Attachment",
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
  constructor(config: BlockToolConfig<AttachmentData, AttachmentConfig>) {
    super(config, { wrapper: "attachment-block" });

    if (!this.data || Object.keys(this.data).length < 1) {
      this.data = this.config?.data;
    }
  }

  renderSettings(): HTMLElement {
    const settings = [
      {
        name: "Menu",
        action: () => {
          useEventListener.dispatchEvent("open-block-menu", {
            block: { id: this.block!.id, type: this.block!.name },
          });
        },
        icon: iconToString(<Settings />),
      },
    ];
    const wrapper = document.createElement("div");

    settings.forEach((tune) => {
      let button = document.createElement("div");
      if (this.nodeRef) button.onclick = tune.action.bind(this);
      this.api.tooltip.onHover(button, tune.name, { placement: "top" });
      button.classList.add("cdx-settings-button");
      button.innerHTML = tune.icon;
      wrapper.appendChild(button);
    });

    return wrapper;
  }

  validate(blockData: any): boolean {
    return true;
  }
  render(): HTMLElement {
    const wrapper = document.createElement("div");
    this.nodes.holder = wrapper;
    this.nodes.holder!.classList.add(this.CSS.wrapper);
    createRoot(this.nodes.holder!).render(
      <AttachmentElementNode
        data={this.data!}
        ref={(e: any) => {
          this.nodeRef = e;
        }}
      />
    );
    return this.nodes.holder!;
  }
}
