import { SanitizerConfig } from "@editorjs/editorjs";
import { BlockToolData, ToolConfig } from "@editorjs/editorjs/types/tools";
import { ContentSections } from "@models/Course/ContentSections";
import { Settings } from "@mui/icons-material";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "@lib/content-editor/utils/iconToString";
import { createRoot } from "react-dom/client";
import { BlockBase } from "../base-blocks";
import {
  FlashCardsGridComponent,
  FlashCardsGridComponentRef,
} from "./flash-cards-grid-component";
import useEventListener from "@hooks/useEventListener";
import { BlockFlashcardGridIcon } from "@ui/icons/block-icons/block-flashcard-grid";

type FlashCardsGridBlockData = BlockToolData<
  Partial<ContentSections.FlashCardsGrid["data"]>
>;

type FlashCardsGridBlockConfig = ToolConfig;

class FlashCardsGridBlock extends BlockBase<
  FlashCardsGridBlockData,
  FlashCardsGridBlockConfig,
  FlashCardsGridComponentRef
> {
  constructor(
    baseConfig: BlockToolConfig<
      FlashCardsGridBlockData,
      FlashCardsGridBlockConfig
    >
  ) {
    super(baseConfig, { wrapper: "flash-card-grid-block" });
  }

  static get toolbox() {
    return {
      icon: iconToString(<BlockFlashcardGridIcon />),
      title: "Flash Card Grid",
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
      <FlashCardsGridComponent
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

export { FlashCardsGridBlock };
