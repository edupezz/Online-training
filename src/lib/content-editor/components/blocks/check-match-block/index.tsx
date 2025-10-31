import useEventListener from "@hooks/useEventListener";
import { ContentSections } from "@models/Course/ContentSections";
import { ExtractArrayType } from "@models/Type-Utils";
import { Settings } from "@mui/icons-material";
import { BlockToolConfig } from "@lib/content-editor/@types/blocks";
import { iconToString } from "@lib/content-editor/utils/iconToString";
import { createRoot } from "react-dom/client";
import { BlockBase } from "../base-blocks";
import {
  CheckMatchComponent,
  CheckMatchComponentRef,
} from "./check-match-component";
import { BlockMultipleChoiceIcon } from "@ui/icons/block-icons/block-multiple-choice";

type CheckMatchBlockData = ContentSections.CheckMatch["data"];
type CheckMatchBlockConfig = {
  data?: CheckMatchBlockData;
};
type CheckMatchItemData = ExtractArrayType<
  ContentSections.ContentSectionsBase["check-match"]["data"]["questions"]
>;

export const DEFAULT_ITEM: CheckMatchItemData = {
  answer: "choice1",
  question: "Question 1",
  option: {
    multiChoices: false,
  },
  alternatives: [
    {
      label: "Choice 1",
      value: "choice1",
    },
  ],
};
export const DEFAULT_DATA: CheckMatchBlockData = {
  styles: {},
  passing_score: 100,
  questions: [DEFAULT_ITEM],
};

export class CheckMatchBlock extends BlockBase<
  CheckMatchBlockData,
  CheckMatchBlockConfig,
  CheckMatchComponentRef
> {
  constructor(
    baseConfig: BlockToolConfig<CheckMatchBlockData, CheckMatchBlockConfig>
  ) {
    super(baseConfig, { wrapper: "check-match" });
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
      icon: iconToString(<BlockMultipleChoiceIcon />),
      title: "Multiple Choice",
    };
  }

  validate(blockData: CheckMatchBlockData): boolean {
    return true;
  }

  render(): HTMLElement {
    const wrapper = document.createElement("div");
    this.nodes.holder = wrapper;

    wrapper.classList.add(this.CSS.wrapper);
    createRoot(wrapper).render(
      <CheckMatchComponent
        data={this.data!}
        ref={(ref) => {
          this.nodeRef = ref;
        }}
      />
    );
    return wrapper;
  }
}
