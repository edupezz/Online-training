import { UseQueryOptions, useQuery } from "react-query";
import { CourseServiceTypes } from "@models/services/CourseService";
import CourseService from "@services/API/CourseService";

function useCourseQuery({
  id,
}: {
  id: number;
  options?: UseQueryOptions<any, Error, CourseServiceTypes.GetCourse, "course">;
}) {
  const { isLoading, error, data } = useQuery<CourseServiceTypes.GetCourse>(
    "course",
    async () => {
      if (isNaN(Number(id))) throw Error("Invalid course id");
      return await CourseService.getbyId(Number(id));
    },
    {}
  );

  return { isLoading, error, data };
}

export { useCourseQuery };
