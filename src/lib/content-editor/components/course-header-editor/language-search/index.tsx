import { Language } from "@models/Language";
import { Autocomplete, TextField } from "@mui/material";
import { ChangeEvent, useCallback, useState } from "react";
import { useQuery } from "react-query";

import { useDebounce } from "@hooks/useDebounced";
import LanguageService from "@services/API/LanguageService";
import { useCourseStore } from "@stores/course";

const LanguageSearch = () => {
  const language = useCourseStore((state) => state.course?.language);
  const id = useCourseStore((state) => state.course?.id);

  const update = useCourseStore((state) => state.update);

  const handlerSelectLanguage = useCallback(
    (_: any, value: Language.LanguageType | null) => {
      if (value) update("language", value.code);
      return value;
    },
    []
  );

  const [languageSearch, setLanguageSearch] = useState<string>("");
  const languageSearchdebounced = useDebounce(languageSearch, 500);

  const {
    data: languageList,
    isLoading,
    isFetching,
  } = useQuery(
    ["language", languageSearchdebounced],
    async () => {
      const response = await LanguageService.get({
        per_page: 124,
        "filters[name]": languageSearchdebounced,
      });
      return response.data;
    },
    { refetchOnWindowFocus: false }
  );

  const handlerOnSearch = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (!event) return;
      const value = event.currentTarget.value;
      setLanguageSearch(value);
      return value;
    },
    []
  );
  return (
    <Autocomplete
      disabled={isFetching || id != null}
      value={
        languageList?.find((languageOpt) => languageOpt.code === language) ??
        null
      }
      sx={{
        maxWidth: "220px",
        flex: "1",
      }}
      getOptionLabel={(option: Language.LanguageType) => option?.name ?? ""}
      isOptionEqualToValue={(
        option: Language.LanguageType,
        value: Language.LanguageType | string
      ) => {
        if (typeof value === "string") return option?.code === value;
        return option?.code === value?.code;
      }}
      options={languageList ?? []}
      loading={isLoading}
      onChange={handlerSelectLanguage}
      onInputChange={(e) => {
        handlerOnSearch(e as any);
      }}
      renderInput={(params) => (
        <TextField placeholder="Select a language" {...params} />
      )}
    />
  );
};

export { LanguageSearch };
