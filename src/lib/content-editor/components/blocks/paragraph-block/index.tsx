import {
  BlockToolData,
  HTMLPasteEventDetail,
  PasteEvent,
  ToolConfig,
} from "@editorjs/editorjs";
import { ContentSections } from "@models/Course/ContentSections";
import { FormatListNumbered, List, Notes } from "@mui/icons-material";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "@lib/content-editor/utils/iconToString";
import { createRoot } from "react-dom/client";
import { BlockBase } from "../base-blocks";
import {
  ParagraphComponent,
  ParagraphComponentRef,
} from "./paragraph-component";
import { BlockParagraphIcon } from "@ui/icons/block-icons/block-paragraph-icon";

type ParagraphBlockData = BlockToolData<
  Partial<ContentSections.Paragraph["data"]>
>;

type ParagraphBlockConfig = ToolConfig<{
  data?: ContentSections.Paragraph["data"];
}>;
class ParagraphBlock extends BlockBase<
  ParagraphBlockData,
  ParagraphBlockConfig,
  ParagraphComponentRef
> {
  constructor(
    config: BlockToolConfig<ParagraphBlockData, ParagraphBlockConfig>
  ) {
    super(config, {
      wrapper: "ce-block__paragraph",
      listUl: "ce-block__paragraph__list",
      listOL: "ce-block__paragraph__listOL",
      listItem: "ce-block__paragraph__listItem",
    });
  }
  static get enableLineBreaks() {
    return true;
  }
  static get toolbox() {
    return {
      icon: iconToString(<BlockParagraphIcon />),
      title: "Paragraph",
    };
  }
  validate(blockData: ParagraphBlockData): boolean {
    blockData.text?.toLocaleLowerCase()! == "this is a paragraph";
    return true;
  }

  onPaste?(event: PasteEvent): void {
    switch (event.type) {
      case "tag":
        const details = event.detail as HTMLPasteEventDetail;
        if (details.data.tagName.toLowerCase() === "p")
          this.api.blocks.insert("paragraph", { text: details.data.innerText });
        break;
    }
    event.stopImmediatePropagation();
    event.stopPropagation();
    event.preventDefault();
  }

  _handlerEmptyLi(li: Node) {
    const list = li.parentElement!;
    list?.removeChild(li);
    const div = document.createElement("div");
    div.innerHTML = "&nbsp;";
    const editable = this.nodeRef?.actions.getElement("text");
    editable?.appendChild(div);
  }
  _handlerKeyDown(event: KeyboardEvent) {
    const { key } = event;
    if (key.toLocaleLowerCase() === "enter") {
      const selection = window.getSelection();
      if (selection) {
        const realTarget = selection.getRangeAt(0).commonAncestorContainer;
        if (realTarget.textContent?.trim() === "") {
          if (realTarget.nodeName === "LI") {
            this._handlerEmptyLi(realTarget);
            const wraper = this.nodeRef!.actions.getElement("text");
            selection.setPosition(wraper!, wraper!.childElementCount);
            event.preventDefault();
            event.stopPropagation();
            return;
          }

          event.preventDefault();
          event.stopPropagation();
          this.api.blocks.insert();
          realTarget.parentElement?.removeChild(realTarget);
          setTimeout(() => {
            this.api.caret.setToBlock(
              this.api.blocks.getCurrentBlockIndex(),
              "end"
            ),
              50;
          });
        }
      }
    }
  }

  static get sanitize() {
    return {
      br: true,
      div: true,
      ul: true,
      ol: true,
      li: true,
      b: true,
      strong: true,
      a: true,
    };
  }

  renderSettings(): HTMLElement {
    const settings = [
      {
        name: "Unorder List",
        action: () => {
          const content =
            this.nodeRef?.actions.getContent() as ParagraphBlockData;
          const ul = document.createElement("ul");
          const li = document.createElement("li");
          ul.classList.add(this.CSS.listUl);
          li.classList.add(this.CSS.listItem);
          li.innerText = "List item";
          ul.appendChild(li);
          if (!content.text) content.text = "";
          content.text += ul.outerHTML;
          this.nodeRef?.actions.reset && this.nodeRef?.actions.reset(content);
        },
        icon: iconToString(<List />),
      },
      {
        name: "Order List",
        action: () => {
          const content =
            this.nodeRef?.actions.getContent() as ParagraphBlockData;
          const ol = document.createElement("ol");
          const li = document.createElement("li");
          ol.classList.add(this.CSS.listOL);
          li.classList.add(this.CSS.listItem);
          li.innerText = "List item";
          ol.appendChild(li);
          if (!content.text) content.text = "";
          content.text += ol.outerHTML;
          this.nodeRef?.actions.reset && this.nodeRef?.actions.reset(content);
        },
        icon: iconToString(<FormatListNumbered />),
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
    this.nodes.holder.addEventListener(
      "keydown",
      this._handlerKeyDown.bind(this)
    );

    wrapper.classList.add(this.CSS.wrapper);
    createRoot(wrapper).render(
      <ParagraphComponent
        data={this.data!}
        ref={(e: any) => {
          this.nodeRef = e;
        }}
      />
    );
    return wrapper;
  }
}

export { ParagraphBlock };
