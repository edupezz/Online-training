import { TagModelService } from "@models/services/TagService";
import TagService from "@services/API/TagService";
import { useQuery } from "react-query";

const useTagsQuery = () => {
  const { ...rest } = useQuery<TagModelService.TagModel[]>(
    ["tags"],
    async () => {
      const responde = await TagService.get({ "filters[types][]": "media" });
      return responde.data;
    },
    { refetchOnMount: false, refetchOnWindowFocus: false }
  );
  return { ...rest };
};

export { useTagsQuery };
