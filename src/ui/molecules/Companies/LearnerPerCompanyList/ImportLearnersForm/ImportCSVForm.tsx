import { Course, CourseContent } from "@models/Course";
import {
  Box,
  Checkbox,
  CircularProgress,
  FormControl,
  FormControlLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
} from "@mui/material";
import CourseService from "@services/API/CourseService";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useQuery } from "react-query";
import { ButtonDefault } from "@ui/atoms/Button";
import { Title } from "@ui/atoms/Title";
import { UploadButton } from "@ui/atoms/UploadButton";
import LanguageService from "@services/API/LanguageService";
import { useHandlerError } from "@utils/useHadlerError";
import { useOnce } from "@hooks/useOnce";
import { Language } from "@models/Language";
import { ChipForm } from "@ui/atoms/ChipForm";
import { TagModelService } from "@models/services/TagService";
import { yupResolver } from "@hookform/resolvers/yup";
import { yup } from "@helper/validator/yup";

type ImportCSVFormData = {
  course_id: number;
  additional_courses: number[];
  tags: string[];
  language: string;
  file: File;
  community: boolean;
};

interface ImportCSVForm {
  onSubmit: (data: ImportCSVFormData) => void;
  onCancel?: () => void;
  listTags: TagModelService.TagModel[];
}

const schema = yup.object({
  language: yup.string().required(),
  //course_id: yup.number().required()
});

const ImportCSVForm = ({ onSubmit, onCancel, listTags }: ImportCSVForm) => {
  const [file, setFile] = useState<File | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [additionalCourses, setAdditionalCourses] = useState<number[]>([]);
  const [listLanguage, setListLanguage] = useState<Language.LanguageType[]>([]);
  const [fileError, setFileError] = useState<undefined | string>(undefined);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ImportCSVFormData>({
    defaultValues: {
      additional_courses: [],
      tags: [],
    },
    resolver: yupResolver(schema),
  });

  const language = watch("language");
  const {
    isLoading,
    isFetching,
    data: courses,
    refetch,
  } = useQuery<CourseContent[]>(
    ["courses", language],
    async () => {
      let filter_language = { "filters[language_codes][]": [language] };
      const response = await CourseService.get({
        perPage: 100,
        ...filter_language,
        "filters[status][]": [Course.Status.PUBLISHED],
      });
      return response.data;
    },
    {
      refetchOnWindowFocus: false,
    }
  );
  const handleAddTags = useCallback((e: SelectChangeEvent<any>) => {
    const {
      target: { value },
    } = e;
    setTags(typeof value === "string" ? value.split(",") : value);
  }, []);

  const handleRemoveTags = useCallback(
    (value: string) => {
      const updateTags = tags.filter((tag) => tag !== value);
      setTags(updateTags);
    },
    [tags]
  );

  const handleAddCourses = useCallback((e: SelectChangeEvent<any>) => {
    const {
      target: { value },
    } = e;
    setAdditionalCourses(typeof value === "string" ? value.split(",") : value);
  }, []);

  const handleRemoveCourses = useCallback(
    (value: number) => {
      const updateCourses = additionalCourses.filter(
        (course) => course !== value
      );
      setAdditionalCourses(updateCourses);
    },
    [tags]
  );

  const handlerSubmit = useCallback(
    (data: ImportCSVFormData) => {
      if (file) {
        onSubmit({ ...data, file });
        setFileError(undefined);
      } else {
        setFileError("File is required");
      }
    },
    [file]
  );

  const getLanguageList = useCallback(async () => {
    try {
      const response = await LanguageService.get();
      setListLanguage(response.data);
    } catch (error) {
      useHandlerError(error);
    }
  }, []);

  const { call: callGetLanguageList, isCalling: isLanguageCalling } =
    useOnce(getLanguageList);

  useEffect(() => {
    callGetLanguageList();
  }, []);

  return (
    <Stack spacing={5} component="form" onSubmit={handleSubmit(handlerSubmit)}>
      <Title>Import Learners</Title>
      <Stack spacing={2}>
        <FormControl>
          <Typography fontSize={"1.1rem"} mb={1} fontWeight={500}>
            Select language:
          </Typography>
          <Select
            {...register("language")}
            defaultValue={isLanguageCalling ? "loading" : "en-us"}
            error={!!errors.language}
          >
            {isLanguageCalling ? (
              <MenuItem value={"loading"}>
                <CircularProgress
                  size={"18px"}
                  sx={{ color: "#F2BE2B", p: 0, m: 0 }}
                />
              </MenuItem>
            ) : (
              listLanguage.map((item) => (
                <MenuItem value={item.code}>{item.name}</MenuItem>
              ))
            )}
          </Select>
        </FormControl>
        <ChipForm
          {...register("tags")}
          name="tags"
          error={errors}
          label="Tags:"
          options={listTags}
          labelKey="name"
          valueKey="name"
          onChange={handleAddTags}
          onDelete={handleRemoveTags}
          value={tags}
          chipBackgroundColor="#C7F3F3"
          chipColor="#000"
          chipIconColor="#367272"
        />
        <FormControl>
          <Typography fontSize={"1.1rem"} mb={1} fontWeight={500}>
            Main course:
          </Typography>
          <Select
            {...register("course_id")}
            defaultValue={isLoading && isFetching ? "loading" : undefined}
            error={!!errors.course_id}
          >
            {isLoading && isFetching ? (
              <MenuItem value={"loading"}>
                <CircularProgress
                  size={"18px"}
                  sx={{ color: "#F2BE2B", p: 0, m: 0 }}
                />
              </MenuItem>
            ) : (
              courses?.map((course) => (
                <MenuItem key={course.id} value={course.id}>
                  {course.title}
                </MenuItem>
              ))
            )}
          </Select>
        </FormControl>
        <ChipForm
          {...register("additional_courses")}
          name="additional_courses"
          error={errors}
          label="Additional courses:"
          options={courses?.filter(course => course.id !== watch("course_id"))}
          labelKey="title"
          valueKey="id"
          onChange={handleAddCourses}
          onDelete={handleRemoveCourses}
          value={additionalCourses}
          chipBackgroundColor="#C7F3F3"
          chipColor="#000"
          chipIconColor="#367272"
        />
        <Box>
          <Typography fontSize={"1.1rem"} mb={1} fontWeight={500}>
            Community:
          </Typography>
          <FormControlLabel
            sx={{
              background: "#F3F3F3",
              borderRadius: 1,
              px: 2,
              py: 1,
              m: 0,
              display: "block",
            }}
            control={
              <Checkbox
                sx={{
                  color: "#D9D9D9",
                  "&.Mui-checked": {
                    color: "#72CFCF",
                  },
                }}
              />
            }
            label={"Add to community"}
            {...register("community")}
          />
        </Box>
        <FormControl>
          <Typography fontSize={"1.1rem"} mb={1} fontWeight={500}>
            Select CSV file:
          </Typography>
          <UploadButton
            error={fileError}
            handleFile={(value) => setFile(value)}
          />
        </FormControl>
        <ButtonDefault variant="contained" disableElevation type="submit">
          Import Learners
        </ButtonDefault>
        <ButtonDefault
          disableElevation
          variant="contained"
          sx={{
            color: "#000",
            bgcolor: "#EEEEEE",
            "&:hover": { bgcolor: "#EEEEEE" },
          }}
          onClick={onCancel}
        >
          Cancel
        </ButtonDefault>
      </Stack>
    </Stack>
  );
};

export { ImportCSVForm };
