import { useCallback, useEffect, useState } from "react";
import {
  Autocomplete,
  AutocompleteInputChangeReason,
  Box,
  Button,
  CircularProgress,
  FormControl,
  InputAdornment,
  Popper,
  PopperProps,
  TextField,
  Typography,
} from "@mui/material";
import { Label } from "./styles";
import useEventListener from "../../../hooks/useEventListener";
import { SimpleModal } from "@ui/atoms/SimpleModal";
import { Stack } from "@mui/system";
import { SearchIcon } from "@ui/icons/SearchIcon";
import { InputForm } from "@ui/atoms/InputForm";
import { Controller, useForm } from "react-hook-form";
import { useToggle } from "@hooks/useToggle";
import MediaGalleryService from "@services/API/MediaGalley";
import { ResourceModelService } from "@models/services/ResourceService";
import { useHandlerError } from "@utils/useHadlerError";
import { useDebounce } from "@hooks/useDebounced";
import { useQuery } from "react-query";
import { Resource } from "@models/Resource";

type ResourcesFormData = ResourceModelService.updateResource;

interface ResourcesModalProps {
  handleAddResource: (
    resource: ResourceModelService.createResource
  ) => Promise<void>;
  handleEditResource: (
    resource: ResourceModelService.updateResource
  ) => Promise<void>;
}

const CustomPopper: React.JSXElementConstructor<PopperProps> = (props) => {
  return (
    <Popper
      {...props}
      style={{ boxShadow: "0px 0px 5px 3px rgba(0,0,0,0.35)", width: "452px" }}
    />
  );
};

const ResourcesModal = ({
  handleAddResource,
  handleEditResource,
}: ResourcesModalProps) => {
  const { value: open, toggle } = useToggle(false);
  const [search, setSearch] = useState("");
  const debouncedsearch = useDebounce(search, 500);
  const {
    isLoading,
    data: mediaList,
    isFetching,
  } = useQuery(["mediaList", debouncedsearch], async () => {
    const response = await MediaGalleryService.get({
      perPage: 10,
      orderBy: "updated_at",
      orderDirection: "desc",
      "filters[file_name]": debouncedsearch,
    });
    return response.data;
  });

  const handlerOnSearch = useCallback(
    (
      event: React.SyntheticEvent,
      value: string,
      reason: AutocompleteInputChangeReason
    ) => {
      setSearch(value);
    },
    []
  );

  const {
    register,
    handleSubmit,
    reset,
    control,

    formState: { errors },
  } = useForm<Resource & { media_id: number }>({
    defaultValues: {},
  });

  const handlerClose = useCallback(() => {
    reset(() => {
      return {} as Resource & { media_id: number };
    });
    toggle(false)();
  }, []);

  const onSubmit = useCallback(
    (resource: Resource) => {
      try {
        const data = {
          description: resource.description,
          title: resource.title,
          media_id: resource.media.id,
        } as ResourcesFormData;
        if (resource.id) data.id = resource.id;
        if (data?.media_id === null) throw new Error("File Id does not exists");

        if (!data?.id) {
          handleAddResource({
            ...data,
          });
        } else {
          handleEditResource({
            ...data,
          });
        }
      } catch (error) {
        useHandlerError(error);
      } finally {
        toggle(false)();
        reset(() => {
          return {} as Resource & { media_id: number };
        });
      }
    },
    [handleAddResource, reset]
  );

  const [titleHeard, setTitleHeard] = useState("");
  const [labelButtonModal, setLabelButtonModal] = useState("");

  useEffect(() => {
    useEventListener.onEvent("EditResourceButton", (data: any) => {
      reset(data);
      setTitleHeard("Edit resource");
      setLabelButtonModal("Update");
      toggle(true)();
    });

    useEventListener.onEvent("AddResourceButton", (data: any) => {
      reset(() => {
        return {} as Resource & { media_id: number };
      });
      setTitleHeard("Add resource");
      setLabelButtonModal("Add resource");

      toggle(true)();
    });
  }, [useEventListener, reset]);

  return (
    <div>
      <SimpleModal
        open={open}
        aria-labelledby="modal-Resource"
        aria-describedby="modal-Resource"
      >
        <Box
          px={7.5}
          width="100%"
          borderRadius={3}
          maxWidth="452px"
          bgcolor={"background.paper"}
          p={6.25}
          boxShadow={24}
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          sx={{
            maxHeight: "70vh",
            overflowY: "auto"
          }}
        >
          <Stack spacing={2}>
            <Typography
              fontSize={"1.625rem"}
              lineHeight="2rem"
              fontWeight={600}
            >
              {titleHeard}
            </Typography>
            <InputForm
              error={errors}
              boxStyles={{ "&>input": { m: 0, mt: "0.6rem", display: "none" } }}
              hidden
              {...register("id")}
            />
            <InputForm
              error={errors}
              label="Title"
              {...register("title")}
              boxStyles={{ "&>input": { m: 0, mt: "0.6rem" } }}
            />
            <FormControl fullWidth>
              <Label>Description</Label>
              <TextField multiline rows={6} {...register("description")} />
            </FormControl>
            <Controller
              name={"media"}
              control={control}
              render={({ field: { onChange, ...props } }) => (
                <Autocomplete
                  getOptionLabel={(option: any) => option?.file_name ?? ""}
                  isOptionEqualToValue={(option, value) => {
                    return option?.id === value?.id;
                  }}
                  options={mediaList ?? []}
                  loading={isLoading}
                  onChange={(_, mediaOption) => {
                    onChange(mediaOption);
                  }}
                  PopperComponent={(props) => <CustomPopper {...props} />}
                  onInputChange={handlerOnSearch}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder="Enter the file name"
                      InputProps={{
                        ...params.InputProps,
                        startAdornment: (
                          <InputAdornment position="start">
                            {!isFetching ? (
                              <SearchIcon sx={{ color: "#AAAAAA" }} />
                            ) : (
                              <CircularProgress
                                size={"24px"}
                                sx={{ color: "#F2BE2B" }}
                              />
                            )}
                          </InputAdornment>
                        ),
                      }}
                    />
                  )}
                  {...props}
                />
              )}
            />
          </Stack>
          <Stack spacing={2} mt={4}>
            <Button variant="contained" type="submit">
              {labelButtonModal}
            </Button>
            <Button
              variant="contained"
              color="secondary"
              onClick={handlerClose}
            >
              Cancel
            </Button>
          </Stack>
        </Box>
      </SimpleModal>
    </div>
  );
};

export { ResourcesModal };
