import { API, BlockAPI, BlockTune, SanitizerConfig } from "@editorjs/editorjs";
import { ContentSections } from "@models/Course/ContentSections";
import {
  FormatAlignCenter,
  FormatAlignLeft,
  FormatAlignRight,
} from "@mui/icons-material";
import { iconToString } from "../../utils/iconToString";

export class AlignmentTune implements BlockTune {
  sanitize?: SanitizerConfig | undefined;
  block: BlockAPI;
  data: ContentSections.BlockStyle;
  api: API;
  static get isTune() {
    return true;
  }
  constructor(config: { api: API; config?: any; block: BlockAPI; data: any }) {
    this.block = config.block;
    this.data = config.data;

    this.api = config.api;
  }
  prepare?(): void | Promise<void> {
    throw new Error("Method not implemented.");
  }
  reset?(): void | Promise<void> {
    throw new Error("Method not implemented.");
  }
  save() {
    return this.data;
  }
  render(): HTMLElement {
    const settings = [
      {
        name: "Left",
        action: (event: MouseEvent) => {
          this.block.call("updateStyles", { alignment: "left" });
          this.data = { ...this.data, alignment: "left" };
        },
        icon: iconToString(<FormatAlignLeft />),
      },
      {
        name: "Center",
        action: (e: any) => {
          this.block.call("updateStyles", { alignment: "center" });
          this.data = { ...this.data, alignment: "center" };
        },
        icon: iconToString(<FormatAlignCenter />),
      },
      {
        name: "Right",
        action: (e: any) => {
          this.block.call("updateStyles", { alignment: "right" });
          this.data = { ...this.data, alignment: "right" };
        },
        icon: iconToString(<FormatAlignRight />),
      },
    ];
    const wrapper = document.createElement("div");
    wrapper.classList.add("ce-settings__alignment");
    settings.forEach((option) => {
      const button = document.createElement("div");
      button.innerHTML = option.icon;
      button.addEventListener("click", option.action);
      this.api.tooltip.onHover(button, option.name, { placement: "top" });
      button.classList.add(this.api.styles.settingsButton);
      button.classList.toggle(
        this.api.styles.settingsButtonActive,
        this.data?.alignment === option.name.toLowerCase()
      );
      wrapper.appendChild(button);
    });

    return wrapper;
  }
}
