import { SectionComponents } from "@models/Course/ContentSections";
import { ImageFullWith } from "./image-full-width";
import { ExternalPage } from "./external-page";
import { Heading } from "./heading";
import { ParagraphWithHeading } from "./paragraph-heading";
import { QuoteWithBackgroundImage } from "./quote-background-image";
import { ImageCentered } from "./Image-centered";
import { Paragraph } from "./paragraph";
import { ImageAndText } from "./image-and-text";
import { Quote } from "./quote";
import { TextOnImage } from "./text-on-image";
import { FlashCardsGrid } from "./interactive-blocks/flash-cards-grid";
import { FlashCardsStack } from "./interactive-blocks/flash-cards-stack";
import { Accordion } from "./interactive-blocks/accordion";
import { Sorting } from "./interactive-blocks/Sorting";
import { CheckMatch } from "./interactive-blocks/check-match";
import { StatementC } from "./statement-c";
import { Video } from "./video";
import { File } from "./file";
import { TextAndLink } from "./interactive-blocks/text-and-link";
import { StatementB } from "./statement-b";
import { StatementD } from "./statement-d";
import { StatementA } from "./statement-a";
import { DividerBlock } from "./divider";
import { DividerContinue } from "./interactive-blocks/divider-continue";
import { TextBox } from "./interactive-blocks/text-box";

export const courseBlocksComponents: SectionComponents = {
  "paragraph-heading": ParagraphWithHeading,
  "external-page": ExternalPage,
  heading: Heading as unknown as any,
  "image-full-width": ImageFullWith as unknown as any,
  "quote-background-image": QuoteWithBackgroundImage,
  "image-centered": ImageCentered as unknown as any,
  paragraph: Paragraph as unknown as any,
  "image-and-text": ImageAndText,
  quote: Quote,
  "text-on-image": TextOnImage,
  "flash-cards-grid": FlashCardsGrid,
  "flash-cards-stack": FlashCardsStack,
  accordion: Accordion,
  sorting: Sorting,
  "check-match": CheckMatch,
  "statement-a": StatementA as unknown as any,
  "statement-c": StatementC as unknown as any,
  "statement-b": StatementB as unknown as any,
  "statement-d": StatementD as unknown as any,
  video: Video as unknown as any,
  file: File,
  "text-and-link": TextAndLink,
  "divider-continue": DividerContinue,
  "text-box": TextBox,
  "divider-block": DividerBlock,
};
