import { Container } from "@mui/material";
import { Box } from "@mui/system";
import { ContentSections } from "src/models/Course/ContentSections";

type ExternalPageProps = {
  data: Partial<ContentSections.ExternalPage["data"]>;
};

const ExternalPage = ({ data: { link, styles } }: ExternalPageProps) => {
  return (
    <Box
      justifyContent="center"
      alignContent={"center"}
      py={12.5}
      bgcolor={styles?.background_color ?? "#F8F8F8"}
    >
      <Container>
        <Box component={"iframe"} height={"526px"} width="100%" src={link} />
      </Container>
    </Box>
  );
};

export { ExternalPage };
