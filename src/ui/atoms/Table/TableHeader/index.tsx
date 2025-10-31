import { TableCell, TableHead, TableHeadProps, TableRow } from "@mui/material";
import { useTable } from "../../../../hooks/useTable";

interface THeaderProps extends TableHeadProps {}

const THeader = ({ ...rest }: THeaderProps) => {
  const { headers, customHeaders, action, actionLabel, tableHeaderStyles } =
    useTable();
  if (!headers) return <TableHead />;
  return (
    <TableHead {...rest}>
      <TableRow>
        {headers.map((header, index) => {
          let customHeaderFn;
          if (customHeaders && header.key) {
            if (customHeaders?.[header.key as string]) {
              customHeaderFn = customHeaders?.[header.key as string];
            }
          }
          return (
            <TableCell
              key={index}
              sx={{
                fontFamily: "Montserrat",
                color: "#A3A5A8",
                fontSize: "1.125em",
                lineHeight: "1.375rem",
                fontWeight: 600,
                ...tableHeaderStyles,
              }}
            >
              {customHeaderFn ? customHeaderFn(header) : header.lable}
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
              fontWeight: 600,
              ...tableHeaderStyles,
            }}
          >
            {actionLabel}
          </TableCell>
        )}
      </TableRow>
    </TableHead>
  );
};

export default THeader;
