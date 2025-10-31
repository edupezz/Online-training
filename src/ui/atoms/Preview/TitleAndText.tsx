import { Box, Typography } from "@mui/material";
import { ContentSections } from "../../../models/Course/ContentSections";

const ParagraphWithHeading = ({
  text,
  heading,
}: ContentSections.ParagraphWithHeading["data"]) => {
  return (
    <Box>
      <Typography
        component={"h1"}
        fontSize="1.75rem"
        fontWeight={600}
        lineHeight="2.125rem"
        mb={6}
      >
        {heading}
      </Typography>
      <>
        <Typography
          component={"p"}
          fontWeight={500}
          fontSize={"1.375rem"}
          color="#858585"
          lineHeight={"2.5rem"}
          sx={{
            wordBreak: "break-word",
          }}
          dangerouslySetInnerHTML={{ __html: text }}
        />
      </>
    </Box>
  );
};

export { ParagraphWithHeading };
