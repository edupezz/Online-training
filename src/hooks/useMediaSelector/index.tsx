import { useCallback } from "react";
import { Media } from "@models/Media";
import { MediaService } from "@models/services/MediaService";
import MediaGalleryService from "@services/API/MediaGalley";
import useEventListener from "@hooks/useEventListener";
import { gerateUniqueId } from "@utils/gerateUniquiId";

type useMediaSelectorProps = {
  type?: keyof typeof MediaService.AttachType;
  id?: number | string;
  file_types?: string[];
};

const useMediaSelector = ({ id, type, file_types }: useMediaSelectorProps) => {
  const attachMedia = useCallback(
    async (media: Media.MediaFile) => {
      if (isNaN(Number(id)) || !type) return;

      await MediaGalleryService.attach(media.id as number, {
        media_attachables_id: Number(id),
        media_attachables_type: MediaService.AttachType[type],
      });
    },
    [id, type]
  );

  const detachMedia = useCallback(
    async (media: Media.MediaFile) => {
      if (isNaN(Number(id)) || !type) return;

      await MediaGalleryService.detach(media.id as number, {
        media_attachables_id: Number(id),
        media_attachables_type: MediaService.AttachType[type],
      });
    },
    [id, type]
  );

  const selectImage: () => Promise<Media.MediaFile> = useCallback(
    () =>
      new Promise((resolve) => {
        const uuid = gerateUniqueId();
        useEventListener.dispatchEvent("media-selector-open", {
          uuid,
          file_types,
        });
        useEventListener.onEvent(
          "media-selector-selected",
          ({ media }: { media: Media.MediaFile }) => {
            if (uuid !== uuid) return;
            resolve(media);
          }
        );
      }),
    []
  );

  return { selectImage, attachMedia, detachMedia };
};

export default useMediaSelector;
