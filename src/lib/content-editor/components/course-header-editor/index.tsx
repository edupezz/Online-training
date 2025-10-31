import { SaveOutlined } from "@mui/icons-material";
import { Box, Stack } from "@mui/system";
import { Button } from "@mui/material";
import React, { Suspense, useCallback } from "react";
import { Media } from "@models/Media";
import { LanguageSearch } from "./language-search";
import CourseService from "@services/API/CourseService";
import { useHandlerError } from "@utils/useHadlerError";
import { useToast } from "@hooks/useToast";
import { useNavigate } from "react-router-dom";
import { Course } from "@models/Course";
import { useCourseStore } from "@stores/course";
import { TitleEditor } from "./title-input";
import { LoadingBox } from "@ui/atoms/LoadingBox";

const CoverEditorLazy = React.lazy(async () => import("./cover-editor"));

const CourseHeaderEditor = () => {
  const id = useCourseStore((state) => state.course?.id);
  const banner_url = useCourseStore((state) => state.course?.banner_url);

  const updateCourse = useCourseStore((state) => state.update);
  const getCourse = useCourseStore((state) => state.get);

  const toast = useToast();
  const navigate = useNavigate();

  const updateHeader = useCallback(async () => {
    const data = getCourse();
    if (!data) return;

    const { id, status, banner_url, ...rest } = data;

    try {
      if (id) {
        await CourseService.update(id, rest);
        toast({ title: "Course Updated", type: "success" });
      } else {
        const response = await CourseService.create({
          banner_url: `https://picsum.photos/seed/${String(
            new Date().getTime()
          ).trim()}/500/500`,
          status: Course.Status.DRAFT,
          content: { blocks: [] },
          ...rest,
        });
        toast({ title: "Course Created", type: "success" });
        navigate(`../edit/${response.data.id}`);
      }
    } catch (error) {
      useHandlerError(error);
    }
  }, []);
  const handlerSelectImage = useCallback(
    async (media: Media.MediaFile) => {
      if (media.id && id !== null) {
        try {
          updateCourse("banner_url", media.url);
          updateCourse("banner", media);
        } catch (error) {
          useHandlerError(error);
        }
      }
    },
    [id]
  );

  const handlerRemoveImage = useCallback(async () => {
    const actualMedia = getCourse()?.banner;
    if (actualMedia) {
      try {
        updateCourse("banner", undefined);
        updateCourse(
          "banner_url",
          `https://picsum.photos/seed/${String(
            new Date().getTime()
          ).trim()}/800/600`
        );
      } catch (error) {
        useHandlerError(error);
      }
    } else {
      updateCourse(
        "banner_url",
        `https://picsum.photos/seed/${String(
          new Date().getTime()
        ).trim()}/800/600`
      );
    }
  }, [id]);

  return (
    <Stack
      direction={{ xs: "column", sm: "column", md: "row" }}
      alignItems="center"
      spacing={6}
      justifyContent={banner_url != null ? "space-between" : "start"}
    >
      <Suspense fallback={<LoadingBox />}>
        {id && (
          <CoverEditorLazy
            onSelect={handlerSelectImage}
            onRemove={handlerRemoveImage}
          />
        )}
      </Suspense>
      <Stack
        spacing={2}
        flex="1"
        width={{ xs: "100%", sm: "100%", md: "auto" }}
      >
        <TitleEditor />
        <Box display={"flex"} flexDirection={"row"} alignItems="center" gap={2}>
          <LanguageSearch />
          {!id && (
            <Button
              variant="contained"
              startIcon={<SaveOutlined fontSize="large" />}
              onClick={updateHeader}
              sx={{
                m: 0,
                fontSize: "1.5rem",
                px: 2,
                py: 1,
                ml: "auto",
                alignSelf: "end",
              }}
            >
              {"Create"}
            </Button>
          )}
        </Box>
      </Stack>
    </Stack>
  );
};

export { CourseHeaderEditor };
