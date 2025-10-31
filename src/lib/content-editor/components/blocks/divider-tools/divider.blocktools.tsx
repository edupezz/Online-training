import { BlockToolData, SanitizerConfig, ToolConfig } from "@editorjs/editorjs";
import { ContentSections } from "@models/Course/ContentSections";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "@lib/content-editor/utils/iconToString";
import { createRoot } from "react-dom/client";
import { BlockBase } from "../base-blocks";
import {
  DividerBlockElementNode,
  DividerBlockElementRef,
} from "./divider.component";
import { BlockDividerIcon } from "@ui/icons/block-icons/block-divider";
import useEventListener from "@hooks/useEventListener";
import { Settings } from "@mui/icons-material";

type DividerBlockData = BlockToolData<
  Partial<ContentSections.DividerBlock["data"]>
>;

type DividerBlockConfig = ToolConfig<{
  data?: ContentSections.DividerBlock["data"];
}>;

export class DividerBlockBlock extends BlockBase<
  DividerBlockData,
  DividerBlockConfig,
  DividerBlockElementRef
> {
  static get toolbox() {
    return {
      icon: iconToString(<BlockDividerIcon />),
      title: "Divider",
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

  constructor(config: BlockToolConfig<DividerBlockData, DividerBlockConfig>) {
    super(config, { wrapper: "divider-block" });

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
      <DividerBlockElementNode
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
