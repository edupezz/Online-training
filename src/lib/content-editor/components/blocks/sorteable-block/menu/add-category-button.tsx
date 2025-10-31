import { useSorteableBlockMenu } from "./sorteable-block.hook";
import { Button, Card, CardContent } from "@mui/material";
import { Add } from "@mui/icons-material";

const AddCategoryButton = () => {
  const { addCategory } = useSorteableBlockMenu();
  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Button
          onClick={addCategory}
          fullWidth
          color="editor"
          variant="contained"
          startIcon={<Add />}
        >
          Add Category
        </Button>
      </CardContent>
    </Card>
  );
};

export { AddCategoryButton };
