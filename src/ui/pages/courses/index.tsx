import { Add, ArrowLeft, ArrowRight } from "@mui/icons-material";
import {
  Box,
  Divider,
  Grid,
  Pagination,
  PaginationItem,
  Stack,
  Typography,
} from "@mui/material";
import { useQuery } from "react-query";
import { useNavigate } from "react-router-dom";
import { Container } from "@mui/system";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { useHandlerError } from "@utils/useHadlerError";
import React, { Suspense, useCallback, useState } from "react";
import { Course, CourseResponse } from "@models/Course";
import { StatusEnum } from "@models/Status";
import { ButtonOutlined } from "@ui/atoms/ButtonOulinent";
import { MultiSelector } from "@ui/atoms/MultiSelector";
import { PageHeader } from "@ui/atoms/PageHeader";
import { MenuDashIcon } from "@ui/icons/MenuDashIcon";
import { CardCourse } from "@ui/molecules/CardCourse";
import CourseService from "@services/API/CourseService";
import LanguageService from "@services/API/LanguageService";
import { CourseServiceTypes } from "@models/services/CourseService";
import { useToast } from "@hooks/useToast";

const CoursesDialog = React.lazy(() => import("@ui/molecules/courses-dialog"));

const COURSES_PER_PAGE = 20;

const Courses = () => {
  const navigator = useNavigate();
  const toast = useToast();

  const [course, setCourse] = useState<CourseResponse | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [languagesFilter, setLanguagesFilters] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string[]>([]);

  const { data: listLanguage } = useQuery(
    ["languages"],
    async () => {
      const response = await LanguageService.get();
      return response.data;
    },
    { refetchOnWindowFocus: false }
  );

  const {
    data: courses,
    isLoading,
    refetch,
  } = useQuery(
    ["courses", currentPage, COURSES_PER_PAGE, languagesFilter, statusFilter],
    async () => {
      const filters = {} as CourseServiceTypes.QueryParams;
      if (!languagesFilter.includes("all"))
        filters["filters[language_codes][]"] = languagesFilter;
      if (!statusFilter.includes("all"))
        filters["filters[status][]"] = statusFilter as Course.Status[];

      const response = await CourseService.get({
        page: currentPage,
        perPage: COURSES_PER_PAGE,
        orderBy: "created_at",
        orderDirection: "desc",
        ...filters,
      });
      return response;
    }
  );

  const resetSelectedCourse = useCallback(() => {
    setCourse(null);
  }, []);

  const handlerArchiveOrDeleteCourse = useCallback(async () => {
    if (course) {
      try {
        if (course?.counts?.learners > 0) {
          // archiver
          await CourseService.updateStatus({
            id: course.id,
            status: Course.Status.ARCHIVED,
          });
        } else {
          // delete
          await CourseService.delete(course.id);
        }
        refetch();
      } catch (error) {
        useHandlerError(error);
      }
    }
    setCourse(null);
  }, [course]);

  const selectCourse = useCallback((course: CourseResponse) => {
    setCourse(course);
  }, []);

  const handlerChangeCourseStatus = useCallback(
    async (course: CourseResponse, newStatus: Course.Status) => {
      try {
        await CourseService.updateStatus({
          id: course.id,
          status: newStatus,
        });
        toast({ title: "Course Status Changed", type: "success" });
        refetch();
      } catch (error) {
        useHandlerError(error);
      }
    },
    []
  );

  return (
    <Box>
      <PageHeader
        title="Courses"
        titleIcon={<MenuDashIcon />}
        ActionComponent={
          <ButtonOutlined
            startIcon={<Add />}
            onClick={() => {
              navigator("create");
            }}
          >
            New course
          </ButtonOutlined>
        }
        subTitleComponent={
          <Stack direction={"row"} spacing={1} mt={2}>
            <MultiSelector
              placeholder="All Languages"
              options={listLanguage ?? []}
              labelKey={"name"}
              valueKey={"code"}
              getValues={(values) => setLanguagesFilters(values)}
            />
            <MultiSelector
              placeholder="All Statuses"
              options={[
                {
                  value: Course.Status.ARCHIVED,
                  label: "Archived",
                },
                {
                  value: Course.Status.DRAFT,
                  label: "Draft",
                },
                {
                  value: Course.Status.PUBLISHED,
                  label: "Published",
                },
              ]}
              labelKey={"label"}
              valueKey={"value"}
              getValues={(values) => setStatusFilter(values)}
            />
          </Stack>
        }
      />
      <Container>
        <Stack mt={"29px"} mb={"45px"} spacing={"29px"}>
          <Typography fontWeight={600} fontSize={"1.125rem"} color={"primary"}>
            {courses
              ? `${courses?.meta?.total} courses and ${courses?.counts.modules} modules`
              : "..."}
          </Typography>
          <Divider />
        </Stack>
        {isLoading ? (
          <LoadingBox />
        ) : (
          <Grid container columns={3} spacing={2} rowSpacing={2}>
            {courses?.data.map((course, index) => (
              <Grid item key={index}>
                <CardCourse
                  course={course}
                  onArchive={selectCourse}
                  onDelete={selectCourse}
                  onChangeStatus={handlerChangeCourseStatus}
                />
              </Grid>
            ))}
          </Grid>
        )}
        {courses?.data && courses.data.length > COURSES_PER_PAGE && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
            }}
          >
            <Pagination
              siblingCount={1}
              count={courses?.meta.total}
              page={currentPage}
              onChange={(e, page) => setCurrentPage(page)}
              renderItem={(item) => (
                <PaginationItem
                  components={{ previous: ArrowLeft, next: ArrowRight }}
                  {...item}
                />
              )}
            ></Pagination>
          </Box>
        )}
      </Container>
      {course && (
        <Suspense fallback={<></>}>
          <CoursesDialog
            canDelete={course.counts.learners === 0}
            learnersCount={course.counts.learners}
            onAccept={handlerArchiveOrDeleteCourse}
            onCancel={resetSelectedCourse}
          />
        </Suspense>
      )}
    </Box>
  );
};

export { Courses };
