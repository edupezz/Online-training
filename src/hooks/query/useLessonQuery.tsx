import { UseQueryOptions, useQuery } from "react-query";
import LessonsService from "@services/API/LessonsService";
import { LessonsServiceTypes } from "@models/services/LessonsService";

function useLessonQuery({
  id,
  options,
}: {
  id: number;
  options?: UseQueryOptions<
    any,
    Error,
    LessonsServiceTypes.GetLesson,
    ["lesson", number]
  >;
}) {
  return useQuery(
    ["lesson", id],
    async () => {
      if (isNaN(Number(id))) throw Error("Invalid course id");
      const response = await LessonsService.getbyId(Number(id));
      return response;
    },
    {
      refetchInterval: false,
      refetchOnWindowFocus: false,
      ...options,
    }
  );
}

export { useLessonQuery };
