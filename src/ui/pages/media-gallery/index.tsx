import React, { useCallback, useEffect, useState } from "react";
import ErrorIcon from "@mui/icons-material/Error";
import {
  Box,
  Typography,
  Modal,
  Pagination,
  PaginationItem,
  CircularProgress,
  Stack,
} from "@mui/material";

import useEventListener from "@hooks/useEventListener";
import { useHandlerError } from "@utils/useHadlerError";

import ToastUpdate from "@ui/atoms/ToastSucess";
import MediaUpload from "@ui/molecules/MediaUpload";
import MediaList from "@ui/molecules/MediaList";
import { PageHeader } from "@ui/atoms/PageHeader";
import { MenuDashIcon } from "@ui/icons/MenuDashIcon";
import MediaGalleryService from "@services/API/MediaGalley";
import { useSearchParams } from "react-router-dom";
import { MediaService } from "@models/services/MediaService";
import { useToast } from "@hooks/useToast";
import { ArrowLeft, ArrowRight } from "@mui/icons-material";
import { MediaModal } from "@ui/atoms/MediaModal";
import { MultiSelector } from "@ui/atoms/MultiSelector";
import { useMediasQuery } from "@hooks/useMediasQuery";
import { useTagsQuery } from "@hooks/useTagsQuery";

const style = {
  position: "absolute" as "absolute",
  top: "30%",
  left: "50%",
  borderRadius: "10px",
  transform: "translate(-50%, -50%)",
  width: 300,
  bgcolor: "#fff",
  border: "none",
  boxShadow: 24,
  p: 1,
  height: "11rem",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
};

const MediaGalleryPage = () => {
  const [progress, setProgress] = useState(0);
  const [upLoading, setUpLoading] = useState(false); //clica para aparecer a mensagem de erro
  const [open, setOpen] = React.useState(false);

  const handleOpen = useCallback(() => setOpen(true), []);
  const handleClose = useCallback(() => {
    clearMessages();
    setOpen(false);
  }, []);

  const { data: listTags } = useTagsQuery();
  const [isShowToastMessage, setIsShowToastMessage] = useState(false);

  useEffect(() => {
    useEventListener.onEvent("CloseToastEvent", (data: any) => {
      setIsShowToastMessage(false);
    });
  }, [useEventListener]);

  const toast = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = searchParams.get("page") ? Number(searchParams.get("page")) : 1;
  const tags = searchParams.get("tags");

  const {
    data: mediaList,
    isFetching,
    isLoading,
    refetch,
  } = useMediasQuery({ page, tags });

  const changeSearchParams = useCallback(
    (name: string, value: string) => {
      if (name !== "page") {
        searchParams.set("page", "1");
      }
      searchParams.set(name, value);
      setSearchParams(searchParams);
    },
    [searchParams]
  );

  const clearMessages = useCallback(() => {
    setUpLoading(false);
    setIsShowToastMessage(false);
  }, []);

  const handleFile = useCallback(async (file: File, tags: string[]) => {
    try {
      useEventListener.dispatchEvent("CloseMediaModal", {});
      handleOpen();

      await MediaGalleryService.post({ file, tags }, (e) => {
        setProgress(Math.round((100 * e.loaded) / e.total));
      });
      toast({
        type: "success",
        message: "File uploaded!",
        title: "Uploaded",
      });

      refetch();
      setIsShowToastMessage(true);
      handleClose();
    } catch (error) {
      setUpLoading(true);
      useHandlerError(error);
    } finally {
      setProgress(0);
    }
  }, []);

  const handleEditMedia = useCallback(
    async (id: number, media: MediaService.updateMedia) => {
      try {
        useEventListener.dispatchEvent("CloseMediaModal", {});

        await MediaGalleryService.update(id, media);
        toast({
          type: "success",
          message: "Media updated!",
          title: "Updated",
        });

        refetch();
      } catch (error) {
        useHandlerError(error);
      }
    },
    []
  );

  const handleDeleteMedia = useCallback(async (id: number) => {
    try {
      setIsShowToastMessage(false);
      await MediaGalleryService.delete(id);
      refetch();
      return true;
    } catch (error) {
      useHandlerError(error);
      return false;
    }
  }, []);

  const headerSubtitle = mediaList
    ? `${
        mediaList.meta.total < 1 ? "There are no" : mediaList.meta.total
      } file${mediaList.meta.total > 1 && "s"} uploaded`
    : null;

  const handleTags = useCallback((values: string[]) => {
    changeSearchParams("tags", values.join(","));
  }, []);

  return (
    <Box mb={6}>
      <PageHeader
        title="Media Gallery"
        subTitle={isLoading ? <CircularProgress /> : headerSubtitle}
        titleIcon={<MenuDashIcon />}
      />
      <Box
        sx={{
          backgroundColor: "#F6F6F9",
          width: "100%",
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            backgroundColor: "none",
          }}
        >
          <Box
            sx={{
              background: "none",
              display: "flex",
              justifyContent: "center",
              width: "96%",
            }}
          >
            <MediaUpload />
            <MediaModal
              handleFile={handleFile}
              handleEditMedia={handleEditMedia}
              listTags={listTags ?? []}
            />
            <Modal
              sx={{ background: "#000000c0" }}
              open={open}
              onClose={handleClose}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={style}>
                <Typography
                  id="modal-modal-title"
                  variant="h6"
                  component="h2"
                  sx={{ fontFamily: "Montserrat", width: "80%" }}
                >
                  Uploading files
                </Typography>
                <Typography
                  id="modal-modal-description"
                  pb={2}
                  sx={{
                    fontFamily: "Montserrat",
                    width: "80%",
                    color: "#838383",
                  }}
                >
                  Do not close this window
                </Typography>
                <Box
                  sx={{
                    width: "80%",
                    backgroundColor: "#D9D9D9",
                    height: "2rem",
                    borderRadius: "20px",
                  }}
                >
                  <Box
                    sx={{
                      width: `${progress}%`,
                      backgroundColor: "#000",
                      height: "2rem",
                      borderRadius: "20px",
                    }}
                  ></Box>
                </Box>
                {upLoading === true && (
                  <Box
                    pt={2}
                    pb={2}
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontSize: ".83rem",
                    }}
                  >
                    <ErrorIcon sx={{ color: "#C53030", fontSize: ".9rem" }} />
                    <span
                      style={{
                        color: "#C53030",
                        padding: "0 .4rem",
                        fontWeight: "500",
                      }}
                    >
                      {" "}
                      Error uploading{" "}
                    </span>
                    Please try again
                  </Box>
                )}
              </Box>
            </Modal>
          </Box>
          {isShowToastMessage && <ToastUpdate />}
          <Box
            width="94%"
            display="flex"
            mt={2}
            mb={5}
            gap={1}
            flexDirection="column"
          >
            <Typography
              variant="h5"
              pt={2.5}
              pb={2.5}
              sx={{ fontFamily: "Montserrat", fontWeight: "500" }}
            >
              Your files
            </Typography>
            <Stack direction={"row"} spacing={2} alignItems="center">
              <Typography sx={{ fontFamily: "Montserrat", fontWeight: "400" }}>
                Filter:
              </Typography>
              <MultiSelector
                placeholder="All Tags"
                options={listTags ?? []}
                labelKey={"name"}
                valueKey={"name"}
                getValues={handleTags}
                defaultValue={tags ? tags.split(",") : ["all"]}
              />
            </Stack>
          </Box>
          {mediaList && mediaList.data.length > 0 && (
            <>
              <MediaList
                mediaList={mediaList.data}
                isCalling={isLoading || isFetching}
                handleDeleteMedia={handleDeleteMedia}
              />
              <Box display={"flex"} justifyContent="center" mt={4} mb={4}>
                <Pagination
                  siblingCount={1}
                  count={mediaList?.meta.last_page}
                  page={page}
                  onChange={(e, page) =>
                    changeSearchParams("page", page.toString())
                  }
                  renderItem={(item) => (
                    <PaginationItem
                      components={{ previous: ArrowLeft, next: ArrowRight }}
                      {...item}
                    />
                  )}
                />
              </Box>
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default MediaGalleryPage;
