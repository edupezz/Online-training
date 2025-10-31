import { ContentSections } from "@models/Course/ContentSections";
import { Box } from "@mui/material";
import { Container } from "@mui/system";
import { useCallback, useState } from "react";
import { AccordionItem } from "./accordion-item";

interface AccordionProps {
  editable: boolean;
  data: Partial<ContentSections.Accordion["data"]>;
}

const Accordion = ({ editable, data: { items, styles } }: AccordionProps) => {
  const [accordionId, setAccordionId] = useState<number | null>(0);
  const handlerOpenAccordion = useCallback(
    (id: number) => () => {
      setAccordionId((oldId) => (id === oldId ? null : id));
    },
    []
  );
  return (
    <Box py={4} bgcolor={styles?.background_color}>
      <Container>
        <Box
          borderRadius={"10px"}
          sx={{
            filter: "drop-shadow(0 0 1px black)",
          }}
        >
          {items &&
            items.map((content, index) => (
              <AccordionItem
                index={index}
                key={`accordion.${index}`}
                content={content}
                expanded={index === accordionId}
                onExpand={handlerOpenAccordion(index)}
                editable={editable}
              />
            ))}
        </Box>
      </Container>
    </Box>
  );
};

export { Accordion };
