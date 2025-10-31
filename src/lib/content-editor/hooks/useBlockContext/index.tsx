import { ContentSections } from "@models/Course/ContentSections";
import React from "react";
import { useContext } from "react";
import {
  BlockContext,
  BlockContextProps,
} from "@lib/content-editor/context/block-context";

const useBlockContext = <
  Key extends keyof ContentSections.ContentSectionsBase = keyof ContentSections.ContentSectionsBase,
  Actions = {}
>() => {
  const { register, actions, editable } = useContext<
    BlockContextProps<Key, Actions>
  >(BlockContext as unknown as React.Context<BlockContextProps<Key, Actions>>);
  return { register, editable, ...actions };
};

export { useBlockContext };
