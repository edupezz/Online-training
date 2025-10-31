import { ReactElement } from "react";
import { Media } from "@models/Media";

export namespace ContentSections {
  type TitleLevel = "h1" | "h2" | "h3";

  export type BlockStyle = Partial<{
    background_color: string;
    padding_top: string | number;
    padding_bottom: string | number;
    color: string;
    alignment: "left" | "right" | "center";
  }>;

  export type ContentGroup =
    | "text"
    | "quote"
    | "image"
    | "multimedia"
    | "interactive"
    | "others"
    | "statement"
    | "video"
    | "file"
    | "divider";

  type BaseContent<GroupKey extends ContentGroup, T> = {
    group: GroupKey;
    block_name?: string;
    background_color?: string;
    lesson_id?: number;
    data: T & { styles: BlockStyle };
  };

  export type TextBox = BaseContent<
    "interactive",
    {
      question: {
        header: string;
        text: string;
      };
      button: {
        label: string;
        background: string;
        color: string;
      };
    }
  >;

  export type DividerContinue = BaseContent<
    "divider",
    {
      button: {
        label: string;
        background: string;
        color: string;
      };
    }
  >;

  export type DividerBlock = BaseContent<
    "divider",
    {
      disabledLabel: boolean;
      label: string;
      thickness: number;
      variant: "center" | "middle" | "full";
    }
  >;

  export type ParagraphWithHeading = BaseContent<
    "text",
    {
      heading: string;
      text: string;
      level?: TitleLevel;
    }
  >;
  export type Paragraph = BaseContent<
    "text",
    {
      text: string;
    }
  >;

  export type ListWithHeading = BaseContent<
    "text",
    {
      heading: string;
      text: string[];
    }
  >;

  export type Heading = BaseContent<
    "text",
    {
      heading: string;
      subtitle?: string;
      level?: TitleLevel;
    }
  >;

  export type TextOnImage = BaseContent<
    "text",
    {
      text: string;
      background_image: string;
      caption: string;
      image_opacity: number;
      image_opacity_color: string;
      background_color: string;
      color?: string;
      media?: Media.MediaFile;
    }
  >;

  export type ExternalPage = BaseContent<
    "others",
    {
      link: string;
    }
  >;

  export type ImageFullWidth = BaseContent<
    "image",
    {
      enableCaption?: boolean;
      image_url: string;
      caption: string;
      media?: Media.MediaFile;
    }
  >;
  export type ImageCentered = BaseContent<
    "image",
    {
      enableCaption?: boolean;
      image_url: string;
      caption?: string;
      media?: Media.MediaFile;
    }
  >;

  export type ImageAndText = BaseContent<
    "image",
    {
      heading: string;
      text: string;
      image_url: string;
      caption: string;
      image_size?: number;
      image_position?: "left" | "right" | "center";
      enable_zoom: boolean;
      media?: Media.MediaFile;
    }
  >;

  export type QuoteWithImage = BaseContent<
    "quote",
    {
      quote: string;
      name: string;
      avatar: string;
      background_image: string;
      background_media?: Media.MediaFile;
      avatar_media?: Media.MediaFile;
    }
  >;
  export type Quote = BaseContent<
    "quote",
    {
      quote: string;
      name?: string;
      avatar?: string;
      media?: Media.MediaFile;
    }
  >;

  export type Statment = BaseContent<
    "statement",
    {
      text: string;
    }
  >;

  export type FlashCardContent = {
    type: "full-card-image" | "text";
    background_image?: string;
    media?: Media.MediaFile;
    text?: string;
  };
  export type FlashCard = {
    front: FlashCardContent;
    back: FlashCardContent;
  };

  export type FlashCardsGrid = BaseContent<
    "interactive",
    {
      cards: FlashCard[];
    }
  >;
  export type FlashCardsStack = BaseContent<
    "interactive",
    {
      cards: Partial<FlashCard>[];
    }
  >;

  export type AccordionItem = {
    title: string;
    content: string;
    media?: Media.MediaFile;
  };

  export type Accordion = BaseContent<
    "interactive",
    {
      items: AccordionItem[];
    }
  >;

  export type SortingItem = {
    id: string | number;
    description: string;
    value: string | number;
  };

  export type SortingItemCategories = {
    id: string | number;
    label: string;
    items: SortingItem[];
  };
  export type Sorting = BaseContent<
    "interactive",
    {
      categories: SortingItemCategories[];
    }
  >;
  export type TextAndLink = BaseContent<
    "interactive",
    {
      text: string;
      label: string;
      link: string;
      button_color?: string;
      button_text_color?: string;
    }
  >;

  export type ModuleStatus = {
    icon: string;
    progress: number;
    label: string;
  };

  export type QuizAlternative = {
    label: string;
    value: string;
  };
  export type CheckMatchQuestion = {
    question: string;
    alternatives: QuizAlternative[];
    answer: string | string[];
    option: Partial<{
      multiChoices: boolean;
    }>;
  };

  export type CheckMatchBanner = { title: string; description: string };
  export type CheckMatch = BaseContent<
    "interactive",
    {
      questions: CheckMatchQuestion[];
      passing_score: number;
      options?: Partial<{
        retry: boolean;
        max_try: number;
      }>;
      banner?: CheckMatchBanner;
    }
  >;

  export type Video = BaseContent<
    "video",
    {
      title?: string;
      iframe: string;
      description?: string;
    }
  >;

  export type File = BaseContent<
    "file",
    {
      options?: {};
      media?: Media.MediaFile;
    }
  >;

  export interface ContentSectionsBase {
    "paragraph-heading": ParagraphWithHeading;
    "list-heading": ListWithHeading;
    heading: Heading;
    paragraph: Paragraph;
    "text-on-image": TextOnImage;
    "image-full-width": ImageFullWidth;
    "image-centered": ImageCentered;
    "image-and-text": ImageAndText;
    "external-page": ExternalPage;
    "quote-background-image": QuoteWithImage;
    quote: Quote;
    "flash-cards-grid": FlashCardsGrid;
    "flash-cards-stack": FlashCardsStack;
    accordion: Accordion;
    sorting: Sorting;
    "check-match": CheckMatch;
    "statement-a": Statment;
    "statement-b": Statment;
    "statement-c": Statment;
    "statement-d": Statment;
    video: Video;
    file: File;
    "text-and-link": TextAndLink;
    "divider-continue": DividerContinue;
    "divider-block": DividerBlock;
    "text-box": TextBox;
  }

  export type Section<
    Key extends keyof ContentSectionsBase = keyof ContentSectionsBase
  > = {
    id: number | string;
    type: Key;
    group?: ContentGroup;
    block_name?: string;
    background_color?: string;
    lesson_id?: number;
    order: number;
    done?: boolean;
    data: ContentSectionsBase[Key]["data"];
  };
}

export type ContentSections = ContentSections.Section[];
export type SectionComponents = Partial<{
  [key in keyof ContentSections.ContentSectionsBase]: (
    props: any
  ) => ReactElement;
}>;
