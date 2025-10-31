import { ContentSections } from "@models/Course/ContentSections";
import { Box, Container } from "@mui/system";
import { useCallback, useState } from "react";
import { FlashCard } from "./flash-card";

type FlashCardsGridProps = {
  data: Partial<ContentSections.FlashCardsGrid["data"]>;
};
const FlashCardsGrid = ({
  data: { cards = [], styles },
}: FlashCardsGridProps) => {
  const [openCardId, setOpenCardId] = useState<number | null>(null);
  const handleOpenCard = useCallback(
    (id: number) => () => {
      setOpenCardId((oldId) => (oldId === id ? null : id));
    },
    []
  );

  return (
    <Box
      pt={styles?.padding_top ? `${styles.padding_top}px` : 4}
      pb={styles?.padding_bottom ? `${styles.padding_bottom}px` : 4}
    >
      <Container
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          rowGap: "1.5rem",
          isolation: "isolate",
          ">div+div": {
            ml: { xs: 0, sm: 0, md: 4 },
            mt: { xs: 4, sm: 4, md: 0 },
          },
          flexDirection: { xs: "column", sm: "column", md: "row" },
        }}
      >
        {cards.map((card, id) => (
          <FlashCard
            key={id}
            onFlip={handleOpenCard}
            id={id}
            flipped={openCardId === id}
            {...card}
          />
        ))}
      </Container>
    </Box>
  );
};

export { FlashCardsGrid };
