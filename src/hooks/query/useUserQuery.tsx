import { UseQueryOptions, useQuery } from "react-query";
import UserService from "@services/API/UserService";
import { AdminUserServiceTypes } from "@models/services/AdminUserService";
import { LearnerUserServiceTypes } from "@models/services/LearnerUserService";

type useUserQueryProps = {
  options?: UseQueryOptions<
    any,
    Error,
    LearnerUserServiceTypes.OutputUser,
    "userLearner"
  >;
};
function useUserQuery({ options }: useUserQueryProps) {
  return useQuery(
    "userLearner",
    async () => {
      return await UserService.me();
    },
    { retry: 2, ...options }
  );
}

export { useUserQuery };
