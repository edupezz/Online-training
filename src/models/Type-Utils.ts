export type ExtractArrayType<ArrayT> =
  ArrayT extends readonly (infer ElementType)[] ? ElementType : never;

export type WithProgress<T> = { progress: number } & T;

export type IsArray<T> = T extends Array<ExtractArrayType<T>>
  ? true
  : T extends [ExtractArrayType<T>]
  ? true
  : false;

export type DeepKeyMapping<T = {}, Path extends string = ""> = (T extends object
  ? keyof {
      [key in keyof T as key extends string
        ? T[key] extends string | number | undefined | null | boolean
          ? `${Path}${key}`
          : IsArray<T[key]> extends true
          ? DeepKeyMapping<ExtractArrayType<T[key]>, `${Path}${key}.${0}.`>
          : DeepKeyMapping<T[key], `${Path}${key}.`>
        : key]: T[key];
    }
  : IsArray<T> extends true
  ? DeepKeyMapping<ExtractArrayType<T>, `${Path}`>
  : "") &
  string;
