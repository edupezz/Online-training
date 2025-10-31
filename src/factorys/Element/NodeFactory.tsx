import { ExtractArrayType } from "@models/Type-Utils";
import { createElement, ReactElement } from "react";

export type Components<T> = Partial<{
  [key in keyof T]: (props: any) => ReactElement;
}>;

export function nodeFactory<
  Components extends { [key: string]: (props: any) => ReactElement },
  Content extends { [key: string]: any }[] = [{ [key: string]: any }]
>(
  blocks: Content,
  components: Components,
  key: keyof ExtractArrayType<Content> & string
) {
  return blocks.map((block, index) => {
    const blockKey =
      block[key as keyof typeof block] === "header"
        ? "heading"
        : block[key as keyof typeof block];

    const { data } = block;
    if (Object.hasOwn(data, "style")) {
      data.styles = block.data.style;
    }
    const element = components[blockKey];
    if (!element) return <></>;
    return createElement(element, { key: `block.${index}`, data });
  });
}
