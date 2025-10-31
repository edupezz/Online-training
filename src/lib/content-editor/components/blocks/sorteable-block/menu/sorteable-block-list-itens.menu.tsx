import { useSorteableBlockMenu } from "./sorteable-block.hook";
import { Grid } from "@mui/material";
import { SorteableBlockItensMenu } from "./sorteable-block-itens.menu";
import { AddCategoryButton } from "./add-category-button";
import { Box } from "@mui/system";

const SorteableBlockItensListMenu = () => {
  const { data } = useSorteableBlockMenu();
  return (
    <Box
      sx={{
        ".MuiPaper-root": {
          backgroundColor: "#fff",
        },
      }}
    >
      <Grid container spacing={4}>
        {data?.categories?.map((category, index) => (
          <Grid item key={category.id} xs={6}>
            <SorteableBlockItensMenu category={category} index={index} />
          </Grid>
        ))}
        <Grid item xs={6}>
          <AddCategoryButton />
        </Grid>
      </Grid>
    </Box>
  );
};

export { SorteableBlockItensListMenu };
