import { List, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { ContentSections } from "../../../models/Course/ContentSections";

const ListWithHeading = ({
  heading,
  text,
}: ContentSections.ListWithHeading["data"]) => {
  return (
    <Box>
      <Typography
        component={"h1"}
        fontSize="1.75rem"
        fontWeight={600}
        lineHeight="2.125rem"
        mb={5}
      >
        {heading}
      </Typography>
      <List
        component={"ul"}
        sx={{
          wordBreak: "break-word",
          fontWeight: 500,
          fontSize: "1.375rem",
          lineHeight: "2.5rem",
          listStyle: "disc",
          listStylePosition: "outside",
          pl: "1rem",
        }}
      >
        {text.map((item, index) => (
          <Box
            key={index}
            component={"li"}
            color="#858585"
            sx={{
              wordBreak: "break-word",
              fontWeight: 500,
              fontSize: "1.375rem",
              lineHeight: "2.5rem",
              "&::marker": {
                fontSize: ".6em",
              },
            }}
            dangerouslySetInnerHTML={{ __html: item }}
          />
        ))}
      </List>
    </Box>
  );
};

export { ListWithHeading };
