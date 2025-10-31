import { createRoot } from "react-dom/client";
import { ConversionConfig, PasteConfig } from "@editorjs/editorjs";
import { BlockToolData, ToolConfig } from "@editorjs/editorjs/types/tools";
import useEventListener from "@hooks/useEventListener";
import { ContentSections } from "@models/Course/ContentSections";
import { Settings } from "@mui/icons-material";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "../../../utils/iconToString";
import {
  ExternalPageComponent,
  ExternalPageElementRef,
} from "./external-page-component";
import { BlockBase } from "../base-blocks";
import { BlockEmbededPageIcon } from "@ui/icons/block-icons/block-embeded-page";

type ExternalPageBlockData = BlockToolData<
  Partial<ContentSections.ExternalPage["data"]>
>;

type ExternalPageBlockConfig = ToolConfig<{}>;

export class ExternalPageBlock extends BlockBase<
  ExternalPageBlockData,
  ExternalPageBlockConfig,
  ExternalPageElementRef
> {
  pasteConfig?: false | PasteConfig | undefined;
  conversionConfig?: ConversionConfig | undefined;
  isReadOnlySupported?: boolean | undefined;
  isInline?: boolean | undefined;

  static get toolbox() {
    return {
      icon: iconToString(<BlockEmbededPageIcon />),
      title: "External Page",
    };
  }

  constructor(
    config: BlockToolConfig<ExternalPageBlockData, ExternalPageBlockConfig>
  ) {
    super(config, { wrapper: "block-video-vimeo" });
    const wrapper = document.createElement("div");
    this.nodes = {
      holder: wrapper,
    };
  }

  title?: string | undefined;
  static get isReadOnlySupported() {
    return true;
  }
  validate(
    blockData: BlockToolData<Partial<ContentSections.ExternalPage["data"]>>
  ): boolean {
    const { link } = blockData;
    const clearIfame = link?.trim();
    if (!clearIfame && clearIfame === "") return false;
    return true;
  }

  static get sanitize() {
    return {
      iframe: true,
    };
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

  render(): HTMLElement {
    const wrapper = document.createElement("div");
    this.nodes.holder = wrapper;

    wrapper.classList.add(this.CSS.wrapper);
    createRoot(wrapper).render(
      <ExternalPageComponent
        data={this.data!}
        ref={(e) => {
          this.nodeRef = e;
        }}
      />
    );
    return wrapper;
  }
}
