import { MediaService } from "@models/services/MediaService";
import MediaGalleryService from "@services/API/MediaGalley";
import { useQuery } from "react-query";

type useMediasQueryProps = {
  page: number;
  search?: string;
  tags?: string | null;
  extensions?: string | null;
};
const useMediasQuery = ({
  page,
  tags = "all",
  search,
  extensions = "",
}: useMediasQueryProps) => {
  const { ...queryData } = useQuery<MediaService.getMediaResponse>(
    ["medias", search, page, tags, extensions],
    async () => {
      let filterTags = tags
        ? { "filters[tags][]": tags.includes("all") ? [] : tags.split(",") }
        : {};
      let filterFileTypes = extensions
        ? {
            "filters[extensions][]":
              extensions === "" ? [] : extensions.split(","),
          }
        : {};
      return await MediaGalleryService.get({
        ...filterTags,
        ...filterFileTypes,
        "filters[file_name]": search ?? "",
        page: page,
        perPage: 15,
        orderBy: "created_at",
        orderDirection: "desc",
      });
    },
    {
      refetchOnMount: false,
      refetchOnWindowFocus: false,
    }
  );

  return {
    ...queryData,
  };
};

export { useMediasQuery };
