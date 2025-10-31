import { ContentSections } from "@models/Course/ContentSections";
import { StoreApi } from "zustand";
import { LessonStore } from ".";

export type BlockSlice = {
  blocks: ContentSections | null;
  getBlock: (id: number) => Promise<void>;
  updateBlock: <T extends keyof ContentSections.ContentSectionsBase>(
    id: number,
    data: ContentSections.ContentSectionsBase[T]["data"]
  ) => () => void;
};

export const BlockSlice = (
  set: StoreApi<LessonStore>["setState"],
  get: StoreApi<LessonStore>["getState"]
) =>
  ({
    blocks: null,
  } as BlockSlice);
