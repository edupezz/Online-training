import useEventListener from "@hooks/useEventListener";
import { ContentSections } from "@models/Course/ContentSections";
import { Media } from "@models/Media";
import { Avatar, Box, Button, Divider, Stack, Typography } from "@mui/material";
import { Container } from "@mui/system";
import { useEditorStore } from "@stores/editor";
import { useCallback, useEffect, useState } from "react";
import { TitleInput } from "../../title-input";
import { LoadingBox } from "@ui/atoms/LoadingBox";

const QuoteMenu = ({ id }: { id: string }) => {
  const getBlockById = useEditorStore((state) => state.getBlockByID);
  const [data, setData] = useState<Partial<
    ContentSections.ContentSectionsBase["quote"]["data"]
  > | null>();

  const updateData = useCallback(
    (data: Partial<ContentSections.ContentSectionsBase["quote"]["data"]>) => {
      setData(data);
    },
    []
  );

  const updateQuestionTitle = useCallback(
    (name: string) => {
      const block = getBlockById(id);
      if (block) {
        block.call("updateData", { name } as Partial<
          ContentSections.ContentSectionsBase["quote"]["data"]
        >);
      }
    },
    [getBlockById]
  );
  const handlerSelectImage = useCallback(() => {
    useEventListener.dispatchEvent("media-selector-open");
    useEventListener.onEvent(
      "media-selector-selected",
      ({ media }: { media: Media.MediaFile }) => {
        const block = getBlockById(id);
        if (block) {
          block.call("updateData", { media } as Partial<
            ContentSections.ContentSectionsBase["quote"]["data"]
          >);
        }
      }
    );
  }, []);

  useEffect(() => {
    const block = getBlockById(id);
    if (!block) return;
    block.call("watch", updateData);
    return () => {
      block.call("clearWatch", updateData);
    };
  }, []);

  if (!data) {
    return (
      <Box>
        <LoadingBox size={32} />
      </Box>
    );
  }

  return (
    <Box width="600px">
      <Container>
        <Stack color={"#fff"} spacing={4}>
          <Typography color={"#fff"}>Edit Quote</Typography>
          <Divider
            sx={{
              borderColor: (theme) => theme.palette.editor.dark,
              width: "100%",
            }}
          />
          <TitleInput
            label="Name"
            title={data?.name as string}
            onChange={updateQuestionTitle}
            placeholder="Person Name"
            inputWrapperStyles={{
              border: `1px solid #495A8B`,
              p: 1,
              borderRadius: "10px",
            }}
          />
          <Divider
            sx={{
              borderColor: (theme) => theme.palette.editor.dark,
              width: "100%",
            }}
          />
          <Box
            display={"flex"}
            justifyContent="space-between"
            alignItems="center"
            my={2}
            width="100%"
          >
            {data && (
              <>
                <Stack spacing={2} width="100%">
                  <Typography
                    color={"#fff"}
                    textOverflow={"ellipsis"}
                    fontWeight={600}
                  >
                    Avatar
                  </Typography>

                  <Stack direction={"row"} alignItems="center" spacing={4}>
                    <Avatar
                      src={
                        data.media
                          ? `${import.meta.env.VITE_API_MEDIA}/media/${data
                              .media.id!}/view`
                          : data.avatar
                      }
                      sx={{
                        width: { xs: "80px", sm: "80px", md: "50px" },
                        height: { xs: "80px", sm: "80px", md: "50px" },
                      }}
                    />
                    <Typography
                      color={"#fff"}
                      maxWidth={"25ch"}
                      overflow="hidden"
                      textOverflow={"ellipsis"}
                    >
                      {data.media?.file_name}
                    </Typography>
                  </Stack>
                </Stack>
              </>
            )}

            <Button
              variant="text"
              sx={{ color: "#72CFCF", px: 1, py: 1 }}
              onClick={handlerSelectImage}
            >
              {data?.media ? "Replace" : "Image"}
            </Button>
          </Box>
          <Divider
            sx={{
              borderColor: (theme) => theme.palette.editor.dark,
              width: "100%",
            }}
          />
        </Stack>
      </Container>
    </Box>
  );
};

export default QuoteMenu;
