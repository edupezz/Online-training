import { DraggableItensType } from "@contrains/DraggableItensType";
import { useDraggable } from "@dnd-kit/core";
import { ContentSections } from "@models/Course/ContentSections";
import { Close, Done, DragHandle } from "@mui/icons-material";
import {
  Badge,
  Box,
  Card,
  CardContent,
  CardProps,
  IconButton,
  Slide,
} from "@mui/material";
import { useEffect, useState } from "react";

interface DraggableCardProps
  extends Omit<CardProps, "id">,
    ContentSections.SortingItem {
  index: number;
  dropped?: boolean;
  correct?: boolean;
}

const DraggableCard = ({
  index,
  description,
  value,
  id,
  sx,
  dropped,
  correct,
  ...rest
}: DraggableCardProps) => {
  const [display, setDisplay] = useState(true);
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: id,
      data: {
        type: DraggableItensType.QUIZCARD,
        index: index,
        id: id,
        data: value,
      },
    });
  useEffect(() => {
    if (dropped) setTimeout(() => setDisplay(!dropped), 1000);
  }, [dropped]);
  return (
    <Slide
      direction={display ? "down" : correct ? "right" : "left"}
      in={display}
      mountOnEnter
      unmountOnExit
      timeout={500}
      style={{ zIndex: 2 }}
    >
      <Badge
        badgeContent={correct ? <Done /> : <Close />}
        color={correct ? "success" : "error"}
        sx={{
          position: "absolute",
          maxWidth: "80%",
          aspectRatio: "1/.5",
          m: "auto",
          inset: 0,
          color: "#fff",

          ".MuiBadge-badge": {
            display: dropped ? "inerit" : "none",
            aspectRatio: "1 / 1",
            p: 2,
            borderRadius: 100,
            top: 2,
            right: 2,
            zIndex: 2,
            ".MuiSvgIcon-root": {
              color: "#fff",
              height: "24px",
              width: "24px",
              maxHeight: "none",
            },
          },
        }}
        ref={setNodeRef}
        {...listeners}
      >
        <Card
          sx={{
            width: "100%",
            isolation: "isolate",
            display: "flex",
            textAlign: "center",
            translate: transform && `${transform.x}px ${transform.y}px`,
            scale: isDragging ? `0.8` : "1",
            cursor: "grab",
            "&.dragged": {
              opacity: 1,
            },
            transform: "scale .4s ease-in-out",

            ...sx,
          }}
          {...attributes}
          {...rest}
        >
          <Box
            bgcolor={"#72CFCF"}
            position="absolute"
            width={"100%"}
            height=".4rem"
            zIndex={-1}
          />
          <CardContent
            sx={{
              p: 4,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              fontSize: dropped ? ".8rem" : "1.2rem",
            }}
          >
            {description}
            <IconButton
              disableFocusRipple
              disableRipple
              sx={{
                position: "absolute",
                bottom: 4,
                borderRadius: 0,
                ":focus": { outline: 0 },
                cursor: isDragging ? "grabbing" : "grab",
              }}
            >
              <DragHandle />
            </IconButton>
          </CardContent>
        </Card>
      </Badge>
    </Slide>
  );
};

export { DraggableCard };
