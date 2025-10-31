import { ImportLearnersError } from "@ui/pages/companies/learners/error-import";
import { Route, Routes } from "react-router-dom";
import { Companies } from "@ui/pages/companies";
import { CompaniesCreate } from "@ui/pages/companies/create";
import { CompaniesDetails } from "@ui/pages/companies/detail";
import { CompaniesEdit } from "@ui/pages/companies/edit";
import { useEffect } from "react";

const CompaniesRoutes = () => {
  return (
    <Routes>
      <Route index element={<Companies />} />
      <Route path="create" element={<CompaniesCreate />} />
      <Route path=":id" element={<CompaniesDetails />} />
      <Route path="edit/:id" element={<CompaniesEdit />} />
      <Route path="error" element={<ImportLearnersError />} />
    </Routes>
  );
};

export default CompaniesRoutes;
