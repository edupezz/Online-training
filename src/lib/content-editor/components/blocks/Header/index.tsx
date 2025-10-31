import { API, BlockAPI, SanitizerConfig } from "@editorjs/editorjs";
import {
  BlockToolData,
  PasteEvent,
  ToolConfig,
} from "@editorjs/editorjs/types/tools";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { ContentSections } from "@models/Course/ContentSections";
import { Settings } from "@mui/icons-material";
import { FormatH1Icon } from "@ui/icons/FormatH1";
import { FormatH2Icon } from "@ui/icons/FormatH2Icon";
import { createRoot } from "react-dom/client";
import { iconToString } from "../../../utils/iconToString";
import { HeaderElementNode, HeaderElementRef } from "./header-element";
import { BlockBase } from "../base-blocks";
import { BlockHeadingIcon } from "@ui/icons/block-icons/block-heading";

type HeaderBlockData = BlockToolData<Partial<ContentSections.Heading["data"]>>;

type HeaderBlockConfig = ToolConfig<{}>;

export class HeaderBlock extends BlockBase<
  HeaderBlockData,
  HeaderBlockConfig,
  HeaderElementRef
> {
  static get toolbox() {
    return {
      icon: iconToString(<BlockHeadingIcon />),
      title: "Header",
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

  constructor(config: BlockToolConfig<HeaderBlockData, HeaderBlockConfig>) {
    super(config, { wrapper: "keirus-header" });

    const wrapper = document.createElement("div");
    this.nodes = {
      holder: wrapper,
    };
  }

  updateStyles(styles: ContentSections.BlockStyle) {
    if (this.nodeRef) this.nodeRef?.actions.updateStyles(styles);
  }

  renderSettings(): HTMLElement {
    const settings = [
      {
        name: "Tool Bar",
        action: () => {
          this.nodeRef!.actions.toggleToolBar();
        },
        icon: iconToString(<Settings />),
      },
      {
        name: "H1",
        action: () => {
          this.nodeRef!.actions.changeLevel("h1");
        },
        icon: iconToString(<FormatH1Icon />),
      },
      {
        name: "H2",
        action: () => {
          this.nodeRef!.actions.changeLevel("h2");
        },
        icon: iconToString(<FormatH2Icon />),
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

  render(): HTMLElement {
    this.nodes.holder!.classList.add(this.CSS.wrapper);
    createRoot(this.nodes.holder!).render(
      <HeaderElementNode
        id={this.block?.id!}
        data={this.data!}
        ref={(e: any) => {
          this.nodeRef = e;
        }}
      />
    );
    return this.nodes.holder!;
  }
}
