import { SxProps, Table, TableProps } from "@mui/material";
import { ReactNode } from "react";
import {
  CustomHeaders,
  CustomTableCells,
  TableContextProvider,
  TableData,
  TableHeader,
} from "../../../context/TableContext";
import { TBody } from "./TableBody";
import THeader from "./TableHeader";

interface TableDefault<T extends any> extends TableProps {
  headers: TableHeader<T>[];
  data: T[];
  customHeaders?: CustomHeaders<T>;
  customTableCells?: CustomTableCells<T>;
  tableCellStyles?: SxProps;
  tableHeaderStyles?: SxProps;
  action?: (date: T) => ReactNode;
  actionLabel?: string;
}
const TableDefault = <T extends Object = TableData<any>>({
  headers,
  data,
  customHeaders,
  customTableCells,
  tableCellStyles,
  tableHeaderStyles,
  action,
  actionLabel = "Action",
  ...rest
}: TableDefault<T>) => {
  return (
    <TableContextProvider
      headers={headers}
      data={data}
      customHeaders={customHeaders}
      customTableCells={customTableCells}
      tableCellStyles={tableCellStyles}
      tableHeaderStyles={tableHeaderStyles}
      action={action}
      actionLabel={actionLabel}
    >
      <Table sx={{ w: "100%" }} {...rest}>
        <THeader />
        <TBody />
      </Table>
    </TableContextProvider>
  );
};

export { TableDefault };
