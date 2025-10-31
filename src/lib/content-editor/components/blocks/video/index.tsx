import { createRoot } from "react-dom/client";
import { ConversionConfig, PasteConfig } from "@editorjs/editorjs";
import { BlockToolData, ToolConfig } from "@editorjs/editorjs/types/tools";
import useEventListener from "@hooks/useEventListener";
import { ContentSections } from "@models/Course/ContentSections";
import { Settings } from "@mui/icons-material";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "../../../utils/iconToString";
import { VideoElementNode, VideoElementRef } from "./video-element";
import { BlockBase } from "../base-blocks";
import { BlockVideoIcon } from "@ui/icons/block-icons/block-video";

type VideoBlockData = BlockToolData<Partial<ContentSections.Video["data"]>>;

type VideoBlockConfig = ToolConfig<{
  data?: ContentSections.Video["data"];
}>;

export class VideoBlock extends BlockBase<
  VideoBlockData,
  VideoBlockConfig,
  VideoElementRef
> {
  pasteConfig?: false | PasteConfig | undefined;
  conversionConfig?: ConversionConfig | undefined;
  isReadOnlySupported?: boolean | undefined;
  isInline?: boolean | undefined;

  static get toolbox() {
    return {
      icon: iconToString(<BlockVideoIcon />),
      title: "Video",
    };
  }

  constructor(config: BlockToolConfig<VideoBlockData, VideoBlockConfig>) {
    super(config, { wrapper: "block-video-vimeo" });

    if (!this.data || Object.keys(this.data).length < 1) {
      this.data = this.config?.data;
    }
  }

  title?: string | undefined;
  static get isReadOnlySupported() {
    return true;
  }

  validate(
    blockData: BlockToolData<Partial<ContentSections.Video["data"]>>
  ): boolean {
    const { description, iframe } = blockData;
    const clearIfame = iframe?.trim();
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
      <VideoElementNode
        data={this.data!}
        ref={(e) => {
          this.nodeRef = e;
        }}
      />
    );
    return wrapper;
  }
}
