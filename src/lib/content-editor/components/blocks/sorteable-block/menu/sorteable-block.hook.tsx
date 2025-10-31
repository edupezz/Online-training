import React, { useContext } from "react";
import { SortingActivityBlockContext } from "./sorteable-block.provider";

export const useSorteableBlockMenu = () => {
  const {
    data,
    addCategory,
    removeCategory,
    updateCategory,
    addCategoryOption,
    updateCategoryOption,
    removeCategoryOption,
  } = useContext(SortingActivityBlockContext);
  return {
    data,
    addCategory,
    removeCategory,
    updateCategory,
    addCategoryOption,
    updateCategoryOption,
    removeCategoryOption,
  };
};
