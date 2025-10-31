import { useCallback, useRef, RefCallback } from "react";

type useRefRegisterFnOptions = Partial<{
  contentType?: "html" | "text";
}>;
export type useRefRegisterFn<T> = (
  key: keyof T | string,
  options?: useRefRegisterFnOptions
) => RefCallback<HTMLElement>;

const getType = (arg: any) => {
  if (Array.isArray(arg)) return "array";
  if (typeof arg === "object") return "object";
  return "any";
};

const buildObject = <T extends { [key: string]: any }>(
  key: string = "",
  value: any,
  object: T = {} as T
): T => {
  const keyList = (key as string).split(".");

  if (key === "") return value;
  if (keyList.length === 1) {
    const currentKey = keyList.shift();
    object[currentKey as keyof T] = value;
    return object;
  }

  const currentKey = keyList.shift();
  if (currentKey === undefined) return object;

  if (Object.hasOwn(object, currentKey!)) {
    const type = getType(object[currentKey]);
    if (type === "object")
      return buildObject(keyList.join("."), value, object[currentKey]);
    if (type === "array") {
      const nextKey = keyList[0];
      if (!isNaN(Number(nextKey))) {
        const numberKey = keyList.shift();
        object[currentKey][numberKey!] = buildObject(keyList.join("."), value, {
          ...object[currentKey][numberKey!],
        });
        return object;
      }
    }
  }

  const nextKey = keyList[0];
  if (!isNaN(Number(nextKey))) {
    //@ts-ignore
    object[currentKey] = [];
    const numberKey = keyList.shift();
    object[currentKey][numberKey!] = buildObject(keyList.join("."), value);
    return object;
  }

  //@ts-ignore
  object[currentKey] = buildObject(keyList.join("."), value);

  return object as T;
};

export const useRefRegister = function <
  T extends { [key: string]: any } = { [key: string]: any }
>() {
  const refMap = useRef(
    new Map<
      keyof T | string,
      { element: HTMLElement; option?: useRefRegisterFnOptions }
    >()
  );

  const register: useRefRegisterFn<T> = useCallback(
    (key, option) => (element) => {
      refMap.current.set(key, { element: element!, option });
    },
    []
  );
  const getElement = (key: keyof Partial<T> | string) => {
    return refMap.current.get(key);
  };

  const getAll = useCallback(() => {
    const out: { [key: string]: any } = {};
    for (const entrie of refMap.current.entries()) {
      const [key, refContent] = entrie;
      if (refContent?.element?.innerHTML)
        if ((key as string).includes(".")) {
          if (refContent.option?.contentType === "text")
            buildObject(key as string, refContent?.element.innerText, out);
          else buildObject(key as string, refContent?.element.innerHTML, out);
        } else {
          if (refContent.option?.contentType === "text")
            out[key as string] = refContent?.element.innerText;
          else out[key as string] = refContent?.element.innerHTML;
        }
    }
    return out;
  }, []);
  return { register, getAll, getElement };
};
