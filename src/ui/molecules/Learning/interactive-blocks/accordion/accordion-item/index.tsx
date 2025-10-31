import { Box, Typography } from "@mui/material";
import AccordionMUI from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import { Add, Remove } from "@mui/icons-material";

import { ContentSections } from "@models/Course/ContentSections";
import { TextPreFormatted } from "@ui/molecules/Learning/TextPreFormatted";
import { useBlockContext } from "@lib/content-editor/hooks/useBlockContext";
import { ImageLazyload } from "@ui/atoms/image-lazy";
import { Stack } from "@mui/system";

type AccordionItemProps = {
  index?: number;
  editable?: boolean;
  expanded: boolean;
  onExpand: () => void;
  content: ContentSections.AccordionItem;
};

const AccordionItem = ({
  index,
  editable,
  expanded,
  onExpand,
  content: { title, content, media },
}: AccordionItemProps) => {
  const { register } = useBlockContext<"accordion">();

  return (
    <AccordionMUI
      expanded={expanded}
      sx={{ "&.MuiPaper-root": { my: 0 } }}
      elevation={0}
    >
      <AccordionSummary
        onClick={onExpand}
        expandIcon={
          expanded ? (
            <Remove sx={{ color: "#061235", fontSize: "2.5rem" }} />
          ) : (
            <Add
              sx={{
                color: "#061235",
                fontSize: {
                  xs: "1.5rem",
                  sm: "1.5rem",
                  md: "2.5rem",
                },
              }}
            />
          )
        }
        sx={{ p: "2rem" }}
      >
        <Typography
          color="#061235"
          fontSize={"1.5rem"}
          fontWeight={600}
          lineHeight="2rem"
          ref={
            register &&
            register(`items.${index}.title`, { contentType: "text" })
          }
          contentEditable={editable}
          suppressContentEditableWarning={editable}
          dangerouslySetInnerHTML={{ __html: title }}
        />
      </AccordionSummary>

      <AccordionDetails
        sx={{ position: "relative", isolation: "isolate", p: 5 }}
      >
        <Box
          position={"absolute"}
          height={"100%"}
          width=".5rem"
          bgcolor={"#72CFCF"}
          left={0}
          top={0}
          zIndex={"-1"}
        />
        <Stack spacing={4}>
          {media && (
            <ImageLazyload
              src={`${import.meta.env.VITE_API_MEDIA}/media/${media?.id}/view`}
              width="500px"
              height={"500px"}
            />
          )}
          <TextPreFormatted
            ref={register && register(`items.${index}.content`)}
            contentEditable={editable}
            suppressContentEditableWarning={editable}
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </Stack>
      </AccordionDetails>
    </AccordionMUI>
  );
};

export { AccordionItem };
