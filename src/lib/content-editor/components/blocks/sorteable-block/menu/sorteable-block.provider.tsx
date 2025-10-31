import { useBlockMenu } from "@lib/content-editor/hooks/useBlockMenu";
import { ContentSections } from "@models/Course/ContentSections";
import { Box } from "@mui/material";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { ListActions } from "@utils/ListActions";
import { useHandlerError } from "@utils/useHadlerError";
import { ReactNode, createContext, useCallback, useContext } from "react";
import {
  sorteableCategoryFactory,
  sorteableCategoryItensFactory,
} from "../utils";

type SortingActivityBlockContextProps = {
  data?: Partial<ContentSections.Sorting["data"]> | null;
  addCategory: () => void;
  addCategoryOption: (index: number) => () => void;
  removeCategory: (index: number) => () => void;
  updateCategory: (
    index: number,
    key: keyof ContentSections.SortingItemCategories
  ) => (
    value: Partial<ContentSections.SortingItemCategories[typeof key]>
  ) => void;
  updateCategoryOption: (
    categoryIndex: number,
    index: number,
    key: keyof ContentSections.SortingItem
  ) => (value: Partial<ContentSections.SortingItem[typeof key]>) => void;
  removeCategoryOption: (categoryIndex: number, index: number) => () => void;
};
export const SortingActivityBlockContext = createContext(
  {} as SortingActivityBlockContextProps
);

type SortingActivityBlockContextProviderProps = {
  id: string;
  children: ReactNode | ReactNode[];
};

const SortingActivityBlockContextProvider = ({
  id,
  children,
}: SortingActivityBlockContextProviderProps) => {
  const { data, updateByKey } = useBlockMenu<"sorting">({ id });

  const addCategory = useCallback(() => {
    const categories = data!?.categories ?? [];
    categories.push(sorteableCategoryFactory(1)[0]);
    updateByKey("categories", [...categories]);
  }, [data]);

  const addCategoryOption = useCallback(
    (categoryIndex: number) => () => {
      const category = data?.categories?.[categoryIndex];
      if (!category) return;
      category.items.push(sorteableCategoryItensFactory(1, category)[0]);
      updateByKey(`categories.${categoryIndex}.items`, [...category.items]);
    },
    [data]
  );

  const removeCategory = useCallback(
    (index: number) => () => {
      try {
        const newList = ListActions.removeByIndex(
          index,
          data?.categories ?? []
        );
        if (newList.length === 0)
          throw Error("You can`t remove all Categories");
        updateByKey("categories", newList);
      } catch (error) {
        useHandlerError(error);
      }
    },
    [data]
  );
  const removeCategoryOption = useCallback(
    (categoryIndex: number, index: number) => () => {
      try {
        const categoryItens = data?.categories?.[categoryIndex];
        if (!categoryItens) return;
        const newList = ListActions.removeByIndex(index, categoryItens.items);
        if (newList.length === 0)
          throw Error("You can`t remove all Categories Itens");
        updateByKey(`categories.${categoryIndex}.items`, newList);
      } catch (error) {
        useHandlerError(error);
      }
    },
    [data]
  );

  const updateCategory = useCallback(
    (index: number, key: keyof ContentSections.SortingItemCategories) =>
      async (
        value: Partial<ContentSections.SortingItemCategories[typeof key]>
      ) => {
        updateByKey(`categories.${index}.${key}`, value);
      },
    []
  );

  const updateCategoryOption = useCallback(
    (
        categoryIndex: number,
        index: number,
        key: keyof ContentSections.SortingItem
      ) =>
      async (value: Partial<ContentSections.SortingItem[typeof key]>) => {
        updateByKey(`categories.${categoryIndex}.items.${index}.${key}`, value);
      },
    []
  );

  if (!data)
    return (
      <Box>
        <LoadingBox size={36} />
      </Box>
    );

  return (
    <SortingActivityBlockContext.Provider
      value={{
        data,
        addCategory,
        removeCategory,
        updateCategory,
        addCategoryOption,
        updateCategoryOption,
        removeCategoryOption,
      }}
    >
      {children}
    </SortingActivityBlockContext.Provider>
  );
};

export { SortingActivityBlockContextProvider };
