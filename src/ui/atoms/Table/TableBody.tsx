import { TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import { useTable } from "../../../hooks/useTable";

const TBody: React.FC = () => {
  const { headers, data, customTableCells, tableCellStyles, action } =
    useTable();
  if (!headers || !data) return <TableBody></TableBody>;
  return (
    <TableBody>
      {data.map((content, contentIndex) => (
        <TableRow key={contentIndex}>
          {headers.map(({ key }, index) => {
            let customTableCellsFn;
            if (customTableCells && key) {
              if (customTableCells?.[key as string]) {
                customTableCellsFn = customTableCells?.[key as string];
              }
            }
            return (
              <TableCell
                key={index}
                sx={{
                  fontFamily: "Montserrat",
                  fontSize: "1.125rem",
                  lineHeight: "1.375rem",
                  fontWeight: 400,
                  ...tableCellStyles,
                }}
              >
                {key && content?.[key]?.toString()
                  ? customTableCellsFn
                    ? customTableCellsFn(content)
                    : content[key]
                  : ""}
              </TableCell>
            );
          })}
          {action && (
            <TableCell
              sx={{
                fontFamily: "Montserrat",
                color: "#A3A5A8",
                fontSize: "1.125em",
                lineHeight: "1.375rem",
                fontWeight: 400,
                ...tableCellStyles,
              }}
            >
              {action(content)}
            </TableCell>
          )}
        </TableRow>
      ))}
    </TableBody>
  );
};

export { TBody };
