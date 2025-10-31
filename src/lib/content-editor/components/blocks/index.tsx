import { ContentEditorTypes } from "../../@types/editor";
import { HeaderBlock } from "./Header";
import { VideoBlock } from "./video";
import { AccordionBlock } from "./accordion-block";
import { ImageCenteredBlock } from "./image-centered";
import { ParagraphBlock } from "./paragraph-block";
import { AlignmentTune } from "../block-tune/alignment-tune";
import { StatementCBlock } from "./statement-c";
import { ParagraphHeadingBlock } from "./paragraph-heading";
import { ImageFullWidthBlock } from "./image-full";
import { StatementBBlock } from "./statement-b";
import { StatementDBlock } from "./statement-d";
import { CheckMatchBlock } from "./check-match-block";
import { ExternalPageBlock } from "./external-page-block";
import { QuoteBlock } from "./quote-tools";
import { ImageAndTextBlock } from "./image-and-text";
import { TextOnImageBlock } from "./text-on-image-block";
import { QuoteBackgroundImageBlock } from "./quote-background-image-block";
import { TextAndLinkBlock } from "./text-and-link-block";
import { FlashCardsGridBlock } from "./flash-cards-grid-block";
import { FlashCardsStackBlock } from "./flash-cards-stack";
import { StatementABlock } from "./statement-a";
import { SorteableBlock } from "./sorteable-block";
import { sorteableCategoryFactory } from "./sorteable-block/utils";
import { AttachmentBlock } from "./attachment-block";
import { DividerBlockBlock } from "./divider-tools/divider.blocktools";
import { DividerContinueBlock } from "./button-continue-block";
import { TextBoxBlock } from "./text-box-block/text-box.block";

export const EditorTools: ContentEditorTypes.EditorTools = {
  heading: {
    class: HeaderBlock,
    config: {
      data: {
        heading: "Hello, im a header",
        level: "h1",
      },
      group: "text",
      type: "heading",
    },
    tunes: ["alignmentTune"],
  },
  paragraph: {
    class: ParagraphBlock,
    tunes: ["alignmentTune"],
    config: {
      data: {
        styles: {},
        text: "This is a paragraph",
      },
      group: "text",
      type: "paragraph",
    },
  },
  "paragraph-heading": {
    class: ParagraphHeadingBlock,
    inlineToolbar: true,
    config: {
      data: {
        styles: {},
        heading: "This is paragraph ",
        text: "with heading",
      },
      group: "text",
      type: "paragraph-heading",
    },
  },
  video: {
    class: VideoBlock,
    inlineToolbar: true,
    config: {
      group: "video",
      type: "video",
      data: {
        styles: {},
        description: "You can add a video description",
        iframe: `<iframe src="https://player.vimeo.com/video/766203258?h=6b0de0571e"  frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>`,
      },
    },
  },
  accordion: {
    class: AccordionBlock,
    inlineToolbar: true,
    config: {
      group: "interactive",
      type: "accordion",
    },
  },
  "image-centered": {
    class: ImageCenteredBlock,
    config: {
      data: {
        image_url: `https://picsum.photos/seed/${String(
          new Date().getTime()
        ).trim()}/1080/720`,
        caption: "You can add a caption to describe an image",
        enableCaption: true,
      },
      group: "image",
      type: "image-centered",
    },
  },
  "image-full-width": {
    class: ImageFullWidthBlock,
    config: {
      data: {
        image_url: `https://picsum.photos/seed/${String(
          new Date().getTime()
        ).trim()}/1080/720`,
        caption: "You can add a caption to describe an image",
        enableCaption: true,
      },
      group: "image",
      type: "image-full-width",
    },
  },
  "text-on-image": {
    class: TextOnImageBlock,
    inlineToolbar: true,
    config: {
      group: "image",
      type: "text-on-image",
      data: {
        background_image: `https://picsum.photos/seed/${String(
          new Date().getTime()
        ).trim()}/1080/500`,
        text: `
        <b>This is a Image with text</b>
        <div>use the <b>tool controls</b> to change the <i>text format</i></div>
        `,
        styles: { color: "#0b1435" },
        image_opacity: 50,
      },
    },
  },
  "image-and-text": {
    class: ImageAndTextBlock,
    inlineToolbar: true,
    config: {
      group: "image",
      type: "image-and-text",
      data: {
        image_url: `https://picsum.photos/seed/${String(
          new Date().getTime()
        ).trim()}/1080/500`,
        text: `
        <b>This is a Image with text</b>
        <div>use the <b>tool controls</b> to change the <i>text format</i></div>
        `,
        image_size: 50,
        styles: { color: "#fff" },
      },
    },
  },
  "statement-a": {
    class: StatementABlock,
    inlineToolbar: true,
    config: {
      data: {
        styles: {},
        text: `
    <b>This is a Statement A</b>
    <div>use the <b>tool controls</b> to change the <i>text format</i></div>
    `,
      },
      group: "statement",
      type: "statement-a",
    },
  },
  "statement-b": {
    class: StatementBBlock,
    inlineToolbar: true,
    config: {
      data: {
        styles: {},
        text: `
        <b>This is a Statement B</b>
        <div>use the <b>tool controls</b> to change the <i>text format</i></div>
        `,
      },
      group: "statement",
      type: "statement-b",
    },
  },
  "statement-c": {
    class: StatementCBlock,
    inlineToolbar: true,
    config: {
      data: {
        styles: {},
        text: `
        <b>This is a Statement C</b>
        <div>use the <b>tool controls</b> to change the <i>text format</i></div>
        `,
      },
      group: "statement",
      type: "statement-c",
    },
  },

  "statement-d": {
    class: StatementDBlock,
    inlineToolbar: true,
    config: {
      data: {
        styles: {},
        text: `
        <b>This is a Statement D</b>
        <div>use the <b>tool controls</b> to change the <i>text format</i></div>
        `,
      },
      group: "statement",
      type: "statement-d",
    },
  },
  "check-match": {
    class: CheckMatchBlock,
    config: {
      data: {
        styles: {},
        passing_score: 85,
        options: {
          retry: true,
        },
        questions: [
          {
            answer: "choice1",
            question: "Question 1",
            option: { multiChoices: false },
            alternatives: [
              {
                label: "Choice 1",
                value: "choice1",
              },
            ],
          },
        ],
      },
      group: "interactive",
      type: "check-match",
    },
  },
  sorting: {
    class: SorteableBlock,
    config: {
      data: {
        categories: sorteableCategoryFactory(3),
      },
      group: "interactive",
      type: "sorting",
    },
  },
  file: {
    class: AttachmentBlock,
    config: {
      data: {
        options: {},
        styles: {},
      },
      group: "file",
      type: "file",
    },
  },
  "external-page": {
    class: ExternalPageBlock,
    config: {
      group: "others",
      type: "external-page",
      data: {
        link: "https://www.kelleyjohnsonenterprises.com/",
      },
    },
  },
  quote: {
    class: QuoteBlock,
    inlineToolbar: true,
    config: {
      group: "quote",
      type: "quote",
      data: {
        avatar: `https://picsum.photos/seed/${String(
          new Date().getTime()
        ).trim()}/150/150`,
        name: "Person name",
        quote: `
        <b>This is a Quote</b>
        <div>use the <b>tool controls</b> to change the <i>text format</i></div>
        `,
      },
    },
  },
  "quote-background-image": {
    class: QuoteBackgroundImageBlock,
    inlineToolbar: true,
    config: {
      group: "quote",
      type: "quote-background-image",
      data: {
        avatar: `https://picsum.photos/seed/${String(
          new Date().getTime()
        ).trim()}/150/150`,
        background_image: `https://picsum.photos/seed/${String(
          new Date().getTime()
        ).trim()}/800/500`,
        name: "Person name",
        quote: `
        <b>This is a Quote</b>
        use the <b>tool controls</b> to change the <i>text format</i>
        `,

        styles: {
          color: "#fff",
        },
      },
    },
  },
  "text-and-link": {
    class: TextAndLinkBlock,
    inlineToolbar: true,
    config: {
      group: "text",
      type: "text-and-link",
      data: {
        text: `
        <b>This is a Link and text</b>
        <div>use the <b>tool controls</b> to change the <i>text format</i></div>
        `,
        link: "https://www.kelleyjohnsonenterprises.com/",
        label: "External Link",
        button_text_color: "#D4D4D4",
        button_color: "#0b1435",
        styles: {
          background_color: "#D4D4D4",
          color: "#0b1435",
        },
      },
    },
  },
  "flash-cards-grid": {
    class: FlashCardsGridBlock,
    inlineToolbar: true,
    config: {
      group: "interactive",
      type: "flash-cards-grid",
      data: {
        cards: [
          {
            front: {
              type: "text",
              text: "Flash Card Grid",
            },
            back: {
              type: "text",
              text: `
              <b>This is a Flash Card Grid</b>
              <div>use the <b>tool controls</b> to change the <i>text format</i></div>
              `,
            },
          },
        ],
      },
    },
  },

  "flash-cards-stack": {
    class: FlashCardsStackBlock,
    inlineToolbar: true,

    config: {
      group: "interactive",
      type: "flash-cards-stack",
      data: {
        cards: [
          {
            front: {
              type: "text",
              text: "Flash Card Stack",
            },
            back: {
              type: "text",
              text: `
              <b>This is a Flash Card Stack</b>
              <div>use the <b>tool controls</b> to change the <i>text format</i></div>
              `,
            },
          },
        ],
      },
    },
  },
  "divider-block": {
    class: DividerBlockBlock,
    config: {
      group: "divider",
      type: "divider-block",
      data: {
        label: "Label",
        thickness: 2,
        disabledLabel: true,
        styles: {
          color: "#B8C4BB",
          padding_bottom: 4,
          padding_top: 4,
        },
      },
    },
  },
  "divider-continue": {
    class: DividerContinueBlock,
    config: {
      group: "divider",
      type: "divider-continue",
      data: {
        button: {
          label: "Continue",
          background: "#0b1435",
          color: "#fff",
        },
        styles: {},
      },
    },
  },
  "text-box": {
    class: TextBoxBlock,
    config: {
      group: "interactive",
      type: "text-box",
      data: {
        styles: {
          color: "#061235",
        },
        question: {
          text: "Question",
          header: "Header",
        },
        button: {
          label: "submit",
          background: "#061235",
          color: "#fff",
        },
      },
    },
  },
  alignmentTune: AlignmentTune,
};
