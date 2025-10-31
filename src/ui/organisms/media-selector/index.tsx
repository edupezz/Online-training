import { Box } from "@mui/system";
import {
  Grid,
  IconButton,
  Pagination,
  PaginationItem,
  Stack,
  Typography,
} from "@mui/material";
import { SimpleModal } from "@ui/atoms/SimpleModal";
import { InputForm } from "@ui/atoms/InputForm";
import { SearchIcon } from "@ui/icons/SearchIcon";
import { MediaSelectorCard } from "@ui/atoms/media-selector-card";
import { Media } from "@models/Media";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { ChangeEvent, useCallback, useEffect, useRef, useState } from "react";
import { useDebounce } from "../../../hooks/useDebounced/index";
import { ArrowLeft, ArrowRight, CloseSharp } from "@mui/icons-material";
import { useToggle } from "../../../hooks/useToggle";
import useEventListener from "../../../hooks/useEventListener";
import { gerateUniqueId } from "@utils/gerateUniquiId";
import { useTagsQuery } from "@hooks/useTagsQuery";
import { useMediasQuery } from "@hooks/useMediasQuery";
import { MultiSelector } from "@ui/atoms/MultiSelector";

type MediaSelectorProps = {
  onSelect?: (media: Media.MediaFile) => void;
  open?: boolean;
  onClose?: () => void;
};
const MediaSelector = ({ onSelect }: MediaSelectorProps) => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [tags, setTags] = useState("");
  const [extensions, setExtensions] = useState("");

  const debounced = useDebounce(search, 500);
  const { toggle, value: open } = useToggle(false);
  const eventUUID = useRef<string | null>(null);

  const { data: listTags } = useTagsQuery();
  const { data, isLoading, refetch } = useMediasQuery({
    page,
    search: debounced,
    tags,
    extensions,
  });

  const onOpen = useCallback(
    (payload?: { uuid?: string; tags: string; file_types?: string[] }) => {
      eventUUID.current = payload?.uuid || gerateUniqueId();
      setTags(tags);
      setExtensions(payload?.file_types ? payload?.file_types.join(",") : "");
      refetch();
      toggle(true)();
    },
    []
  );

  const handleTags = useCallback((values: string[]) => {
    setTags(values.join(","));
  }, []);

  useEffect(() => {
    useEventListener.onEvent("media-selector-open", onOpen);
    return () => {
      useEventListener.removeEvent("media-selector-open", onOpen);
    };
  }, []);

  const UpdateSearch = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.currentTarget.value);
  }, []);

  const handlerSelect = useCallback(
    (media: Media.MediaFile) => () => {
      useEventListener.dispatchEvent("media-selector-selected", {
        media,
        uuid: eventUUID.current,
      });
      setExtensions("");
      setTags("all");

      eventUUID.current = null;

      toggle(false)();
    },
    [onSelect]
  );

  return (
    <SimpleModal open={open}>
      <Box
        width={"80%"}
        maxHeight={"80vh"}
        display="flex"
        flexDirection={"column"}
        justifyContent={"center"}
        position="relative"
      >
        <Box maxHeight={"80vh"}>
          <Box
            bgcolor={"#061235"}
            pb={4}
            zIndex={100}
            sx={{
              backdropFilter: "blur(4px)",
              boxShadow: "0 0 10px 1px black",
            }}
          >
            <Box
              display={"flex"}
              alignItems="center"
              justifyContent={"end"}
              width="100%"
              boxSizing={"border-box"}
            >
              <IconButton
                size="small"
                onClick={toggle(false)}
                sx={{
                  color: (theme) => theme.palette.editor_text.main,
                  ":hover": {
                    color: "#ff5722",
                  },
                  borderRadius: 0,
                  pb: "8px",
                }}
              >
                <CloseSharp />
              </IconButton>
            </Box>
            <Stack
              px={4}
              direction={"row"}
              alignItems="center"
              justifyContent={"space-between"}
            >
              <Typography
                fontSize={"1.4rem"}
                fontWeight={600}
                color={(theme) => theme.palette.editor_text.main}
              >
                Media Selector
              </Typography>
              <Stack direction={"row-reverse"} spacing={1}>
                <InputForm
                  inputWrapperStyles={{
                    borderColor: (theme) => (theme as any).palette.editor.main,
                    svg: {
                      color: (theme) => (theme as any).palette.editor.main,
                    },
                  }}
                  boxStyles={{
                    color: (theme) => (theme as any).palette.editor_text.main,
                  }}
                  value={search}
                  iconStart={<SearchIcon />}
                  onChange={UpdateSearch}
                />
                <MultiSelector
                  color="editor"
                  placeholder="All Tags"
                  options={listTags ?? []}
                  labelKey={"name"}
                  valueKey={"name"}
                  getValues={handleTags}
                  defaultValue={tags ? tags.split(",") : ["all"]}
                  sx={{
                    background: (theme) => theme.palette.editor.main,
                    color: (theme) => theme.palette.editor.contrastText,
                    "[aria-expanded=true]": {
                      background: (theme) => theme.palette.editor.dark,
                      color: (theme) => theme.palette.editor.contrastText,
                    },
                  }}
                />
              </Stack>
            </Stack>
          </Box>
          <Box
            bgcolor={(theme) => theme.palette.editor_text.dark}
            sx={{
              flex: 1,
              flexGrow: 1,
              flexBasis: "100%",
              maxHeight: "75vh",
              minHeight: "75vh",

              overflowY: "scroll",
            }}
          >
            {(!isLoading && (
              <Grid
                container
                spacing={2}
                p={4}
                justifyContent={{ sx: "center" }}
              >
                {data?.data.map((media) => (
                  <Grid
                    item
                    lg={2}
                    md={4}
                    sm={6}
                    key={media.id}
                    sx={{ width: "100%" }}
                  >
                    <MediaSelectorCard
                      media={media}
                      onAdd={handlerSelect(media)}
                    />
                  </Grid>
                ))}
                {data?.data.length === 0 && (
                  <Grid md={12}>
                    <Box
                      display={"flex"}
                      justifyContent="center"
                      alignItems={"center"}
                      mt={8}
                    >
                      <Box
                        bgcolor={(theme) => theme.palette.keirus_yellow.dark}
                        p={8}
                        maxWidth="60%"
                        mx={"auto"}
                      >
                        <Typography
                          fontSize={"1.4rem"}
                          fontWeight={600}
                          color={"#fff"}
                        >
                          Media not found
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                )}
              </Grid>
            )) || (
              <Grid>
                <Box my={8}>
                  <LoadingBox />
                </Box>
              </Grid>
            )}
            {data && data?.data.length > 1 && (
              <Box
                display={"flex"}
                justifyContent="center"
                mt={4}
                py={4}
                bgcolor={(theme) => theme.palette.editor.main}
              >
                <Pagination
                  sx={{
                    ".MuiButtonBase-root": {
                      color: "#000",
                    },
                  }}
                  siblingCount={1}
                  count={data?.meta.last_page}
                  page={page}
                  onChange={(e, page) => setPage(page)}
                  renderItem={(item) => (
                    <PaginationItem
                      components={{ previous: ArrowLeft, next: ArrowRight }}
                      {...item}
                    />
                  )}
                />
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </SimpleModal>
  );
};

export { MediaSelector };
