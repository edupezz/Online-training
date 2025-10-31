import { SanitizerConfig } from "@editorjs/editorjs";
import { BlockToolData, ToolConfig } from "@editorjs/editorjs/types/tools";
import { ContentSections } from "@models/Course/ContentSections";
import { Settings } from "@mui/icons-material";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "@lib/content-editor/utils/iconToString";
import { createRoot } from "react-dom/client";
import { BlockBase } from "../base-blocks";
import {
  ImageFullWidthComponent,
  ImageFullWidthComponentRef,
} from "./image-full-component";
import useEventListener from "@hooks/useEventListener";
import { BlockImageFullIcon } from "@ui/icons/block-icons/block-image-full";

type ImageFullWidthBlockData = BlockToolData<
  Partial<ContentSections.ImageCentered["data"]>
>;

type ImageFullWidthBlockConfig = ToolConfig;

class ImageFullWidthBlock extends BlockBase<
  ImageFullWidthBlockData,
  ImageFullWidthBlockConfig,
  ImageFullWidthComponentRef
> {
  constructor(
    baseConfig: BlockToolConfig<
      ImageFullWidthBlockData,
      ImageFullWidthBlockConfig
    >
  ) {
    super(baseConfig, { wrapper: "image-full-block" });
  }

  static get toolbox() {
    return {
      icon: iconToString(<BlockImageFullIcon />),
      title: "Image Full",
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

  render(): HTMLElement {
    const wrapper = document.createElement("div");
    this.nodes.holder = wrapper;

    wrapper.classList.add(this.CSS.wrapper);
    createRoot(wrapper).render(
      <ImageFullWidthComponent
        id={this.block?.id}
        data={this.data!}
        ref={(e: any) => {
          this.nodeRef = e;
        }}
      />
    );
    return wrapper;
  }
}

export { ImageFullWidthBlock };
