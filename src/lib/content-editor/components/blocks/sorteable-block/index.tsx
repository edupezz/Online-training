import { BlockToolData, SanitizerConfig, ToolConfig } from "@editorjs/editorjs";
import { ContentSections } from "@models/Course/ContentSections";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "@lib/content-editor/utils/iconToString";
import { createRoot } from "react-dom/client";
import { BlockBase } from "../base-blocks";
import {
  SorteableBlockComponent,
  SorteableBlockComponentRef,
} from "./sorteable-block.component";
import useEventListener from "@hooks/useEventListener";
import { Settings } from "@mui/icons-material";
import { BlockSorteableActivityIcon } from "@ui/icons/block-icons/block-sorteable-activity";

type SorteableBlockData = BlockToolData<
  Partial<ContentSections.Sorting["data"]>
>;

type SorteableBlockConfig = ToolConfig<{
  data?: ContentSections.Sorting["data"];
}>;

export class SorteableBlock extends BlockBase<
  SorteableBlockData,
  SorteableBlockConfig,
  SorteableBlockComponentRef
> {
  static get toolbox() {
    return {
      icon: iconToString(<BlockSorteableActivityIcon />),
      title: "Sorting Activity",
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
  constructor(
    config: BlockToolConfig<SorteableBlockData, SorteableBlockConfig>
  ) {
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
      <SorteableBlockComponent
        data={this.data!}
        ref={(e: any) => {
          this.nodeRef = e;
        }}
      />
    );
    return this.nodes.holder!;
  }
}
