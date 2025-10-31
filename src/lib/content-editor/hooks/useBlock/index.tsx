import { ContentSections } from "@models/Course/ContentSections";
import { useCallback, useState } from "react";
import { useRefRegister } from "../useRefRegister";
import { ObjectUtils } from "@utils/object-utils";

type ContentTypeKey = keyof ContentSections.ContentSectionsBase;

type Data<Key extends ContentTypeKey = ContentTypeKey> = Partial<
  ContentSections.ContentSectionsBase[Key]["data"]
> & {
  styles?: ContentSections.BlockStyle;
};

type useBlockProps<ContentType extends ContentTypeKey = ContentTypeKey> = {
  initialData: Data<ContentType>;
};

export const useBlock = <ContentType extends ContentTypeKey = ContentTypeKey>({
  initialData,
}: useBlockProps<ContentType>) => {
  const [currentData, setCurrentData] = useState(initialData);
  const { getAll, register, getElement } = useRefRegister<Data<ContentType>>();

  const getContent = useCallback(() => {
    return ObjectUtils.rightJoin(getAll(), currentData);
  }, [currentData]);

  const updateStyles = useCallback((newStyles: Data<ContentType>["styles"]) => {
    setContent({ styles: newStyles } as Data<ContentType>);
  }, []);

  const setContent = useCallback((content: Data<ContentType>) => {
    if (!content) return;
    setCurrentData((old) => ({
      ...old,
      ...content,
      styles: { ...old?.styles, ...content?.styles },
      ...getAll(),
    }));
  }, []);

  const updateContentByKey = useCallback(
    (key: keyof Partial<Data<ContentType>>, content: any) => {
      setCurrentData((old) =>
        ObjectUtils.updateObject(key as string, content, old)
      );
    },
    []
  );

  const reset = useCallback((content: Data<ContentType>) => {
    setCurrentData(content);
  }, []);
  return {
    currentData,
    setContent,
    getContent,
    register,
    updateStyles,
    reset,
    getElement,
    updateContentByKey,
  };
};
