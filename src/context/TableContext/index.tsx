import { SxProps } from "@mui/material";
import { createContext, ReactNode } from "react";
import {
  TableData,
  TableHeader,
  CustomHeaders,
  CustomTableCells,
} from "./@types";

interface TableContextProps<T extends TableData<T>> {
  headers: TableHeader<T>[];
  data: T[];
  customHeaders?: CustomHeaders<T>;
  customTableCells?: CustomTableCells<T>;
  action?: (date: T) => ReactNode;
  actionLabel: string;
  tableCellStyles?: SxProps;
  tableHeaderStyles?: SxProps;
}

interface TableContextProviderProps<T extends Object = TableData<{}>> {
  data: T[];
  headers: TableHeader<T>[];
  customHeaders?: CustomHeaders<T>;
  customTableCells?: CustomTableCells<T>;
  action?: (date: T) => ReactNode;
  children: ReactNode;
  tableCellStyles?: SxProps;
  tableHeaderStyles?: SxProps;
  actionLabel: string;
}

export const TableContext = createContext<TableContextProps<any>>(
  {} as TableContextProps<{}>
);
export const TableContextProvider = <T extends Object = TableData<any>>({
  data,
  headers,
  customHeaders,
  customTableCells,
  tableCellStyles,
  tableHeaderStyles,
  action,
  actionLabel,
  children,
}: TableContextProviderProps<T>) => {
  return (
    <TableContext.Provider
      value={{
        headers,
        data,
        customHeaders,
        customTableCells,
        action,
        actionLabel,
        tableCellStyles,
        tableHeaderStyles,
      }}
    >
      {children}
    </TableContext.Provider>
  );
};

export type { TableData, TableHeader, CustomHeaders, CustomTableCells };
