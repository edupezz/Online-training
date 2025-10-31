import { ContentSections } from "@models/Course/ContentSections";
import { useSorteableBlockMenu } from "./sorteable-block.hook";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  IconButton,
  List,
  Paper,
  Stack,
} from "@mui/material";
import { TrashIcon } from "@ui/icons/block-icons/trash.icon";
import { TitleInput } from "../../../title-input";
import { CategoryItensForm } from "./category-itens-form";
import { Add } from "@mui/icons-material";

type SorteableBlockItensMenuProps = {
  category: Partial<ContentSections.SortingItemCategories>;
  index: number;
};
const SorteableBlockItensMenu = ({
  category,
  index,
}: SorteableBlockItensMenuProps) => {
  const {
    addCategoryOption,
    updateCategory,
    updateCategoryOption,
    removeCategory,
    removeCategoryOption,
  } = useSorteableBlockMenu();
  return (
    <Card variant="outlined" sx={{ height: "100%" }}>
      <CardHeader
        title={
          <TitleInput
            onChange={updateCategory(index, "label")}
            title={category.label ?? ""}
            inputWrapperStyles={{
              width: "100%",
              color: "#000",
              border: "none",
            }}
            placeholder={"title"}
          />
        }
        action={
          <IconButton
            onClick={removeCategory(index)}
            sx={{
              bgcolor: "#AC6E8E",
              color: "#fff",
              ":hover": {
                color: "#fff",
                bgcolor: "#cf4f53",
              },
            }}
          >
            <TrashIcon />
          </IconButton>
        }
      />
      <Divider variant="middle" flexItem />

      <CardContent>
        <Paper elevation={0}>
          <List>
            <Stack spacing={2}>
              {category.items?.map((item, itemIndex) => (
                <CategoryItensForm
                  key={item.id}
                  item={item}
                  onUpdate={updateCategoryOption(
                    index,
                    itemIndex,
                    "description"
                  )}
                  onRemove={removeCategoryOption(index, itemIndex)}
                />
              ))}
              <Button
                onClick={addCategoryOption(index)}
                fullWidth
                startIcon={<Add />}
                color="editor"
                variant="contained"
              >
                Add Item
              </Button>
            </Stack>
          </List>
        </Paper>
      </CardContent>
    </Card>
  );
};

export { SorteableBlockItensMenu };
