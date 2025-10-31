import { ReactNode } from "react";

export type TableData<T> = { [key in keyof T]: T[key] };

export type TableHeader<T extends any> = {
  lable: string;
  key?: keyof T;
};

export type CustomHeaders<T> = Partial<{
  [key in keyof T]: (header: TableHeader<T>) => string | ReactNode;
}>;
export type CustomTableCells<T> = Partial<{
  [key in keyof T]: (data: TableData<T>) => string | ReactNode;
}>;
