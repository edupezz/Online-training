import { ContentSections } from "@models/Course/ContentSections";
import { IconButton, LinearProgress, Slide, Typography } from "@mui/material";
import { Box, Container, Stack, SxProps } from "@mui/system";
import { useCallback, useState } from "react";
import { FlashCardOnStack } from "./flash-card-stack";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";

type FlashCardsStackProps = {
  data: Partial<ContentSections.FlashCardsStack["data"]>;
};

const ButtonStyles: SxProps = {
  background: "#72CFCF",
  color: "#FFFFFF",
  filter: "brightness(1.1)",

  ":focus": {
    background: "#72CFCF",
    color: "#FFFFFF",
  },
  "&.Mui-disabled": {
    color: "#FFFFFF",
    background: "#72CFCF",
    opacity: 0.5,
  },
};

const FlashCardsStack = ({
  data: { cards = [], styles },
}: FlashCardsStackProps) => {
  const [cardId, setCardId] = useState(0);
  const changeCard = useCallback(
    (value: number) => () => {
      setCardId((oldCardId) => oldCardId + value);
    },
    []
  );
  return (
    <Box
      pt={styles?.padding_top ? `${styles.padding_top}px` : 4}
      pb={styles?.padding_bottom ? `${styles.padding_bottom}px` : 4}
    >
      <Container>
        <Box display={"flex"} justifyContent="center" width={"100%"}>
          {cards.map((card, index) => (
            <Slide
              key={index}
              direction="left"
              in={index === cardId}
              mountOnEnter
              unmountOnExit
            >
              <FlashCardOnStack {...card} index={index} />
            </Slide>
          ))}
        </Box>
        <Stack
          width={"fit-content"}
          direction={"row"}
          spacing={2}
          alignItems="center"
          justifyContent={"space-around"}
          my={4}
          mx="auto"
        >
          <IconButton
            sx={ButtonStyles}
            onClick={changeCard(-1)}
            disabled={cardId - 1 < 0}
          >
            <ChevronLeft />
          </IconButton>
          <Stack flex={3} alignItems="center" spacing={2}>
            <Typography>
              {cardId + 1} of {cards.length}
            </Typography>
            <LinearProgress
              sx={{
                width: "70%",
                maxWidth: "236px",
                minWidth: "236px",
                background: "#B8C4BB",
                ">.MuiLinearProgress-bar": {
                  background: "#72CFCF",
                },
              }}
              variant="determinate"
              value={((cardId + 1) * 100) / cards.length}
            />
          </Stack>
          <IconButton
            sx={ButtonStyles}
            onClick={changeCard(1)}
            disabled={cardId + 1 >= cards.length}
          >
            <ChevronRight />
          </IconButton>
        </Stack>
      </Container>
    </Box>
  );
};

export { FlashCardsStack };
