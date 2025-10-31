import { ContentSections } from "@models/Course/ContentSections";
import { Box, Stack } from "@mui/system";
import { DragEvent, useCallback, useMemo, useRef, useState } from "react";
import {
  DndContext,
  DragEndEvent,
  MouseSensor,
  TouchSensor,
  useSensor,
} from "@dnd-kit/core";
import { DraggableCard } from "./draggableCard";
import { DropZone } from "./dropZone";
import { Button, Grid, Typography } from "@mui/material";
import { Refresh } from "@mui/icons-material";
import { restrictToWindowEdges } from "@dnd-kit/modifiers";
import { useLayoutEffect } from "react";
import { ListActions } from "@utils/ListActions";

type SortingProps = {
  data: Partial<ContentSections.Sorting["data"]>;
};
export function getCoordinate(event: DragEvent) {
  return { x: event.clientX, y: event.clientY };
}

type CategoriesResponse = ContentSections.SortingItemCategories & {
  items?: ContentSections.SortingItem[];
};
const Sorting = ({ data: { categories } }: SortingProps) => {
  const items = useMemo(
    () =>
      ListActions.randomize(
        categories?.reduce((itens, category) => {
          const categoryItens = category.items ?? [];
          return [...itens, ...categoryItens];
        }, [] as ContentSections.SortingItem[]) ?? []
      ),
    [categories]
  );
  const [list, setList] = useState<ContentSections.SortingItem[]>(
    ListActions.randomize(
      categories?.reduce((itens, category) => {
        const categoryItens = category.items ?? [];

        return [...itens, ...categoryItens];
      }, [] as ContentSections.SortingItem[]) ?? []
    )
  );
  const [categoriesResponse, setCategoriesResponse] = useState<
    CategoriesResponse[]
  >(
    categories
      ? categories.reduce((newCategories, category) => {
          newCategories.push({ ...category, items: [] });
          return newCategories;
        }, [] as CategoriesResponse[])
      : []
  );
  const [isDone, setDone] = useState(false);

  const responseRef = useRef({ cards__correct: 0, total: items?.length ?? 0 });
  const addResponse = useCallback(() => {
    responseRef.current.cards__correct += 1;
  }, []);

  const handlerRestart = useCallback(() => {
    setList(ListActions.randomize(items));
    setCategoriesResponse(
      categories
        ? categories.map((category) => ({ ...category, items: [] }))
        : [] ?? []
    );
    responseRef.current.cards__correct = 0;
  }, [categories]);

  const handlerOnDragEnd = useCallback(
    (event: DragEndEvent) => {
      if (!event.over) return;
      const itemDragged = event.active;
      const dropzone = event.over;

      const item = items.find((iten) => iten.id === itemDragged.id);
      if (!item) return;

      if (dropzone.id === item!.value) addResponse();

      setCategoriesResponse((oldCategoriesResponse) => {
        const categorieIndex = oldCategoriesResponse.findIndex(
          (categorie) => categorie.id === dropzone?.id
        );
        oldCategoriesResponse[categorieIndex].items ??= [];
        oldCategoriesResponse[categorieIndex].items!.push(item!);
        return [...oldCategoriesResponse];
      });

      setList((old) =>
        old ? old.filter((item) => item.id !== itemDragged.id) : []
      );
    },
    [items]
  );

  const mouseSensor = useSensor(MouseSensor);
  const touchSensor = useSensor(TouchSensor);

  useLayoutEffect(() => {
    if (list) setDone(list.length < 1);
  }, [list]);

  useLayoutEffect(() => {
    handlerRestart();
  }, [categories]);

  return (
    <Box
      bgcolor={"#F8F8F8"}
      p={{ xs: 2, sm: 2, md: 4, lg: 8 }}
      position="relative"
      overflow={"hidden"}
    >
      <DndContext
        onDragEnd={handlerOnDragEnd}
        sensors={[mouseSensor, touchSensor]}
        modifiers={[restrictToWindowEdges]}
      >
        <Stack>
          <Box
            position={"relative"}
            maxWidth={"400px"}
            width="100%"
            sx={{ aspectRatio: "1/.5" }}
            mx="auto"
            p={1}
          >
            {isDone && (
              <Stack
                display={"flex"}
                justifyContent={"center"}
                alignItems="center"
                flexDirection={"column"}
                width={"100%"}
                height={"100%"}
                spacing={2}
              >
                <Stack direction={"row"} spacing={"1rem"}>
                  <Typography fontWeight={600}>
                    {responseRef.current.cards__correct}/
                    {responseRef.current.total}
                  </Typography>
                  <Typography fontWeight={600}>cards correct</Typography>
                </Stack>
                <Button
                  onClick={handlerRestart}
                  endIcon={<Refresh />}
                  size="large"
                  sx={{ fontSize: "1.5rem", px: 2, py: 1, borderRadius: 2 }}
                >
                  Replay
                </Button>
              </Stack>
            )}
            {list?.map((item, pos) => (
              <DraggableCard {...item} key={pos} index={pos} />
            ))}
          </Box>
          <Grid container spacing={4} my={4}>
            {categoriesResponse.map(({ id, label, items }) => {
              return (
                <Grid item xs={12} sm={6} md={4} key={id}>
                  <DropZone id={id} label={label}>
                    {items?.map((item, pos) => (
                      <DraggableCard
                        key={item.id}
                        description={item.description}
                        id={item.id}
                        value={item.value}
                        index={pos}
                        dropped={true}
                        correct={item.value === id}
                      />
                    ))}
                  </DropZone>
                </Grid>
              );
            })}
          </Grid>
        </Stack>
      </DndContext>
    </Box>
  );
};

export { Sorting };
