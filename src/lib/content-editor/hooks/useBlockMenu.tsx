import useEventListener from "@hooks/useEventListener";
import { ContentSections } from "@models/Course/ContentSections";
import { Media } from "@models/Media";
import { DeepKeyMapping } from "@models/Type-Utils";
import { useEditorStore } from "@stores/editor";
import { gerateUniqueId } from "@utils/gerateUniquiId";
import { ObjectUtils } from "@utils/object-utils";
import { useCallback, useEffect, useMemo, useState } from "react";

type useBlockMenuProps = { id: string };

export const useBlockMenu = <
  Key extends keyof ContentSections.ContentSectionsBase
>({
  id,
}: useBlockMenuProps) => {
  const getBlockById = useEditorStore((state) => state.getBlockByID);
  const getBlockDataByID = useEditorStore((state) => state.getBlockDataByID);

  const [dbId, setDdbId] = useState<number | undefined>();

  useEffect(() => {
    const block = getBlockById(id);
    if (!block) return;
    block.call("getDbId", (id?: number) => {
      setDdbId(id);
    });
  }, [id, getBlockById]);

  const [data, setData] = useState<Partial<
    ContentSections.ContentSectionsBase[Key]["data"]
  > | null>();

  const updateBlock = useCallback(
    (payload: Partial<ContentSections.ContentSectionsBase[Key]["data"]>) => {
      const block = getBlockById(id);
      if (block) {
        block.call(
          "updateData",
          payload as Partial<ContentSections.ContentSectionsBase[Key]["data"]>
        );
        block.dispatchChange();
        setData(
          (old) =>
            ObjectUtils.rightJoin(payload, old!) as Partial<
              ContentSections.ContentSectionsBase[Key]["data"]
            >
        );
      }
    },
    []
  );

  const handlerChangeField = useCallback(
    (key: keyof Partial<ContentSections.ContentSectionsBase[Key]["data"]>) =>
      (
        value: Partial<
          ContentSections.ContentSectionsBase[Key]["data"][typeof key]
        >
      ) => {
        updateBlock({
          [key]: value,
        } as Partial<ContentSections.ContentSectionsBase[Key]["data"]>);
      },
    []
  );

  const handlerChangeStyleField = useCallback(
    (
        key: keyof Partial<
          ContentSections.ContentSectionsBase[Key]["data"]["styles"]
        >
      ) =>
      (
        value: Partial<
          ContentSections.ContentSectionsBase[Key]["data"]["styles"][typeof key]
        >
      ) => {
        updateBlock({
          styles: { [key]: value },
        } as any);
      },
    []
  );

  const handlerSelectImage = useCallback(
    (key?: keyof Partial<ContentSections.ContentSectionsBase[Key]["data"]>) =>
      () => {
        const fieldKey = key ?? "media";
        const eventId = gerateUniqueId();
        useEventListener.dispatchEvent("media-selector-open", {
          uuid: eventId,
        });
        useEventListener.onEvent(
          "media-selector-selected",
          ({ media, uuid }: { media: Media.MediaFile; uuid: string }) => {
            if (uuid !== eventId) return;
            updateBlock({ [fieldKey]: media } as any);
            useEventListener.removeEvent;
          }
        );
      },
    []
  );

  const updateData = useCallback(
    (data: Partial<ContentSections.ContentSectionsBase[Key]["data"]>) => {
      setData(data);
    },
    []
  );

  const updateByKey = useCallback((key: string, content: any) => {
    const block = getBlockById(id);
    if (block) {
      block.call("updateByKey", { key, content });
      setData((old) => ObjectUtils.updateObject(key, content, old));
      block.dispatchChange();
    }
  }, []);

  const preparedUpdateByKey = useCallback(
    (
        key: DeepKeyMapping<
          Partial<ContentSections.ContentSectionsBase[Key]["data"]>
        >
      ) =>
      (content: any) => {
        updateByKey(key, content);
      },
    []
  );

  useEffect(() => {
    const block = getBlockDataByID(id);
    setData(block);
  }, []);

  return {
    data,
    dbId,
    updateData,
    handlerChangeField,
    handlerChangeStyleField,
    handlerSelectImage,
    updateByKey,
    preparedUpdateByKey,
  };
};
