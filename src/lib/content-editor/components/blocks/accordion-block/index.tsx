import useEventListener from "@hooks/useEventListener";
import { ContentSections } from "@models/Course/ContentSections";
import { Settings } from "@mui/icons-material";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "@lib/content-editor/utils/iconToString";
import { createRoot } from "react-dom/client";
import { BlockBase } from "../base-blocks";
import {
  AccordionComponent,
  AccordionComponentRef,
} from "./accordion-component";
import { BlockAccordionIcon } from "@ui/icons/block-icons/block-accordion";

type AccordionBlockData = Partial<ContentSections.Accordion["data"]>;
type AccordionBlockConfig = {
  data?: AccordionBlockData;
};

export const DEFAULT_ITEM: ContentSections.AccordionItem = {
  content: "You Can add a Text content in accordions",
  title: "New Accordion",
};
export const DEFAULT_DATA: AccordionBlockData = {
  items: [DEFAULT_ITEM],
};

export class AccordionBlock extends BlockBase<
  AccordionBlockData,
  AccordionBlockConfig
> {
  nodeRef: AccordionComponentRef | null;
  constructor(
    baseConfig: BlockToolConfig<AccordionBlockData, AccordionBlockConfig>
  ) {
    super(baseConfig, { wrapper: "keirus-header" });
    if (!this.data?.items)
      this.data =
        this.config?.data && Object.keys(this.config?.data).length > 1
          ? this.config.data
          : DEFAULT_DATA;
    this.CSS = {
      wrapper: "keirus-header",
    };
    this.nodes = {
      holder: null,
    };
    this.nodeRef = null;
  }

  static get enableLineBreaks() {
    return true;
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

  static get toolbox() {
    return {
      icon: iconToString(<BlockAccordionIcon />),
      title: "Accordion",
    };
  }

  validate(blockData: AccordionBlockData): boolean {
    return true;
  }

  render(): HTMLElement {
    const wrapper = document.createElement("div");
    this.nodes.holder = wrapper;

    wrapper.classList.add(this.CSS.wrapper);
    createRoot(wrapper).render(
      <AccordionComponent
        data={this.data!}
        ref={(ref) => {
          this.nodeRef = ref;
        }}
      />
    );
    return wrapper;
  }
}
