import React, { useCallback } from "react";
import {
  Box,
  CircularProgress,
  Container,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { ContentSections } from "@models/Course/ContentSections";
import { ExtractArrayType } from "@models/Type-Utils";
import { Add } from "@mui/icons-material";
import { useBlockMenu } from "@lib/content-editor/hooks/useBlockMenu";
import { AccordionItemForm } from "./accordion-item-form";
import { ListActions } from "@utils/ListActions";
import { useHandlerError } from "@utils/useHadlerError";
import { useCourseStore } from "@stores/course";

const DEFAULT_ITEM = {
  content: "You Can add a Text content in accordions",
  title: "New Accordion",
};

type AccordionMenuProps = { id: string };
type AccordionItemData = ExtractArrayType<
  ContentSections.ContentSectionsBase["accordion"]["data"]["items"]
>;

const AccordionMenu = ({ id }: AccordionMenuProps) => {
  const courseId = useCourseStore((state) => state.course?.id);
  const { data, dbId, updateByKey } = useBlockMenu<"accordion">({
    id,
  });

  const addItem = useCallback(() => {
    const itemData = DEFAULT_ITEM;
    const items = data!.items ?? [];
    updateByKey("items", [...items, itemData]);
  }, [data]);

  const removeItemByIndex = useCallback(
    (index: number) => {
      try {
        const newList = ListActions.removeByIndex(index, data!.items ?? []);
        if (newList.length === 0) throw Error("You can`t remove all items");
        updateByKey("items", newList);
      } catch (error) {
        useHandlerError(error);
      }
    },
    [data]
  );

  const handlerUpdateItem = useCallback(
    (key: string, content: any) => {
      updateByKey(key, content);
    },
    [data]
  );

  return (
    <Box color={"#fff"} width="auto" minWidth={"500px"}>
      <Container>
        <Stack spacing={2}>
          <Stack spacing={4} direction="row">
            <Typography color={(theme) => theme.palette.editor_text.main}>
              Edit Accordion
            </Typography>
            {!data && (
              <CircularProgress
                sx={{ color: "#F1BF24" }}
                size={20}
                thickness={1}
                variant="indeterminate"
              />
            )}
          </Stack>
          <Divider sx={{ borderColor: "#495A8B" }} />
          {data &&
            data.items!.map((item, index) => (
              <React.Fragment key={`accordeon.${index}}.item`}>
                <AccordionItemForm
                  blockId={dbId ?? id}
                  index={index}
                  item={item}
                  onUpdate={handlerUpdateItem}
                  onRemove={removeItemByIndex}
                />
                {index === data.items!.length - 1 && (
                  <Divider sx={{ borderColor: "#495A8B" }} />
                )}
              </React.Fragment>
            ))}
        </Stack>
      </Container>
      <Box
        display={"flex"}
        justifyContent="center"
        alignItems={"center"}
        width="100%"
      >
        <Tooltip title="Add Item">
          <IconButton
            onClick={addItem}
            color="inherit"
            aria-label="Add item"
            sx={{
              background: "#495A8B",
              color: "#fff",
              ":hover": {
                background: "#fff",
                color: "#495A8B",
              },
              mx: "auto",
              my: 4,
            }}
          >
            <Add />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
};

export { AccordionMenu };
export default AccordionMenu;
