import { DraggableItensType } from "@contrains/DraggableItensType";
import { useDroppable } from "@dnd-kit/core";
import { ContentSections } from "@models/Course/ContentSections";
import { Box, Typography } from "@mui/material";
import { ReactNode } from "react";

interface DropZoneProps
  extends Pick<ContentSections.SortingItemCategories, "id" | "label"> {
  children?: ReactNode | ReactNode[];
}
const DropZone = ({ id, label, children }: DropZoneProps) => {
  const { setNodeRef } = useDroppable({
    id,
    data: {
      accepts: [DraggableItensType.QUIZCARD],
    },
  });

  return (
    <Box
      sx={{
        display: "flex",
        flexBasis: "calc(100%/2 - 10px)",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        isolation: "isolate",
        maxWidth: "400px",
        textAlign: "center",
        aspectRatio: { xs: "1/.8", sm: "1/.8", md: "1/.5" },
        mx: "auto",
        background: "#F2F2F2",
        border: "2.5px dashed #797979",
        boxSizing: "border-box",
        borderRadius: 1,
        overflow: "hidden",
      }}
      ref={setNodeRef}
    >
      {children}
      <Typography fontWeight={600} color="#797979">
        {label}
      </Typography>
    </Box>
  );
};

export { DropZone };
