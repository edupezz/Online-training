import { Route, Routes } from "react-router-dom";
import { TeamMembersCreate } from "@ui/pages/team-members/create";
import { TeamMembersEdit } from "@ui/pages/team-members/edit";
import { TeamMembersList } from "@ui/pages/team-members";

const TeamMembersRoutes = () => {
  return (
    <Routes>
      <Route index element={<TeamMembersList />} />
      <Route path="create" element={<TeamMembersCreate />} />
      <Route path="edit/:id" element={<TeamMembersEdit />} />
    </Routes>
  );
};

export default TeamMembersRoutes;
