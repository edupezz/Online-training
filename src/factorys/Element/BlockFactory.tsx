import { ContentSections } from "@models/Course/ContentSections";
import { courseBlocksComponents } from "@ui/molecules/Learning";
import { ReactElement, createElement } from "react";
import { FadeInBlockObservable } from "@ui/molecules/FadeInBlockObservable";

export function blockFactory(
  blocks: ContentSections,
  progressEvents?: boolean
) {
  return blocks.map((block, index) => (
    <FadeInBlockObservable
      block={block}
      key={index}
      progressEvents={progressEvents}
    >
      {nodeFactory(block.type, block)}
    </FadeInBlockObservable>
  ));
}

export type Components<T> = Partial<{
  [key in keyof T]: (props: any) => ReactElement;
}>;

export function nodeFactory(
  key: keyof ContentSections.ContentSectionsBase,
  block: ContentSections.Section<typeof key>
) {
  const element = courseBlocksComponents[key];

  if (!element) return <></>;
  return createElement(element, { key: block.id, data: block.data });
}
