import { useCallback, useEffect, useState } from "react";

type useListConfig<T> = {
  initialData?: T;
};
export const useList = <T extends Object>({
  initialData,
}: useListConfig<T[]>) => {
  const [data, setData] = useState(initialData ?? []);
  useEffect(() => {
    setData(initialData ?? []);
  }, [initialData]);

  const handlerRemoveAt = (indexToBeRemoved: number, data: T[]) => {
    return data.filter((_, index) => index !== indexToBeRemoved);
  };
  const handlerMoveToIndex = useCallback(
    (currentIndex: number, newIndex: number, data: T[]) => {
      if (currentIndex === newIndex) return data;
      const newList = [] as T[];
      data.forEach((item, index) => {
        if (index === newIndex)
          newList.push({ ...data[currentIndex], order: index + 1 });
        else {
          if (currentIndex !== index)
            newList.push({ ...item, order: index + 1 });
          if (currentIndex === index) {
            newList.push({ ...data[newIndex], order: index + 1 });
          }
        }
      });

      return newList;
    },
    []
  );
  const addNewItem = useCallback((content?: Partial<T>) => {
    setData((oldData) => [...oldData, { ...content } as T]);
  }, []);

  const moveToIndex = useCallback((currentIndex: number, newIndex: number) => {
    setData((oldData) => handlerMoveToIndex(currentIndex, newIndex, oldData));
  }, []);

  const removeAt = useCallback((indexToBeRemoved: number) => {
    setData((oldData) => handlerRemoveAt(indexToBeRemoved, oldData));
  }, []);

  const removeByField = useCallback((field: keyof T, value: any) => {
    setData((oldData) => oldData.filter((item) => item[field] !== value));
  }, []);
  const moveItem = useCallback(
    (index: number, direction: "up" | "down") => () => {
      if (direction === "up") return moveToIndex(index, index - 1);
      return moveToIndex(index, index + 1);
    },
    []
  );

  return { data, removeAt, moveToIndex, addNewItem, moveItem, removeByField };
};
