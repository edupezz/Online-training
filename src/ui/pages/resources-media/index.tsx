import { useCallback, useState } from "react";
import { Box, Pagination, PaginationItem } from "@mui/material";

import { ResourcesModal } from "@ui/molecules/ResourcesModal";
import { PageHeader } from "@ui/atoms/PageHeader";
import { MenuDashIcon } from "@ui/icons/MenuDashIcon";
import { ResourceCard } from "@ui/atoms/resources/ResourceCard";
import { SimpleDialog } from "@ui/molecules/SimpleDialog";
import { ButtonOutlined } from "@ui/atoms/ButtonOulinent";
import { Add, ArrowLeft, ArrowRight } from "@mui/icons-material";
import useEventListener from "@hooks/useEventListener";
import { Resource } from "@models/Resource";
import ResourceService from "@services/API/Resources";
import { useHandlerError } from "@utils/useHadlerError";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { ResourceModelService } from "@models/services/ResourceService";
import { useQuery } from "react-query";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useToast } from "@hooks/useToast";

type ResourseAction = {
  action: "edit" | "delete";
  id: number;
};

interface PaginationProps {
  current_page: number;
  from: number;
  last_page: number;
  per_page: number;
  to: number;
  total: number;
}

const ResourcesPage = () => {
  const [action, setAction] = useState<ResourseAction | null>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const toast = useToast();
  const page = searchParams.get("page") ? Number(searchParams.get("page")) : 1;
  const {
    isLoading,
    isFetching,
    data: resourceData,
    refetch,
  } = useQuery<ResourceModelService.getResourceResponse>(
    ["resources", page],
    async () => {
      return await ResourceService.get({ page: page, perPage: 16, orderBy: "created_at", orderDirection: 'desc' });
    },
    {
      refetchOnWindowFocus: false,
    }
  );

  const openAddResourceModal = useCallback(() => {
    useEventListener.dispatchEvent("AddResourceButton", {});
  }, []);

  const openEditResourceModal = useCallback((data: Resource) => {
    useEventListener.dispatchEvent("EditResourceButton", {
      ...data,
      media_id: data.media.id,
    });
  }, []);

  const setEditResourceId = useCallback(
    (id: number) => () => {
      setAction({ id, action: "edit" });
      const editResource = resourceData?.data.find(
        (resource) => resource.id === id
      );
      if (editResource) {
        openEditResourceModal(editResource);
      }
    },
    [openAddResourceModal, resourceData]
  );
  const resetAction = useCallback(() => {
    setAction(null);
  }, []);

  const setDeleteResourceId = useCallback(
    (id: number) => () => setAction({ id, action: "delete" }),
    []
  );

  const handleAddResource = useCallback(
    async (resource: ResourceModelService.createResource) => {
      try {
        await ResourceService.post(resource);
        toast({
          type: "success",
          message: "Resource created!",
          title: "Created",
        });
        refetch();
      } catch (error) {
        useHandlerError(error);
      }
    },
    []
  );

  const handleEditResource = useCallback(
    async (resource: ResourceModelService.updateResource) => {
      try {
        await ResourceService.update(resource);
        toast({
          type: "success",
          message: "Resource Updated!",
          title: "Updated",
        });
        refetch();
      } catch (error) {
        useHandlerError(error);
      }
    },
    [resourceData]
  );

  const handleDeleteResource = useCallback(async (id: number) => {
    try {
      await ResourceService.delete(id);

      refetch();
    } catch (error) {
      useHandlerError(error);
    } finally {
      resetAction();
    }
  }, []);

  return (
    <Box>
      <PageHeader
        title="Resources"
        subTitle={`${resourceData?.meta.total ?? "-"} Resources `}
        sx={{
          color: "#000",
        }}
        titleIcon={<MenuDashIcon />}
        ActionComponent={
          <ButtonOutlined startIcon={<Add />} onClick={openAddResourceModal}>
            Add resource
          </ButtonOutlined>
        }
      />
      <ResourcesModal
        handleAddResource={handleAddResource}
        handleEditResource={handleEditResource}
      />
      <SimpleDialog
        open={action ? action.action === "delete" : false}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        title="Are you sure ?"
        text="This action can not be reversed."
        onAcceptText="Yes, delete this resource"
        onCancel={resetAction}
        onAccept={() =>
          action?.id ? handleDeleteResource(action?.id) : resetAction
        }
      />
      <Box
        mt={5}
        display="flex"
        maxWidth={"95%"}
        mx="auto"
        justifyItems={"center"}
      >
        {isLoading || isFetching ? (
          <LoadingBox />
        ) : (
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "stretch",
              justifyContent: "flex-start",
            }}
          >
            <Box
              sx={{
                backgroundColor: "none",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,264px)",
                rowGap: 4,
                justifyContent: "space-around",
                width: "100%",
              }}
            >
              {resourceData?.data.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  onDelete={setDeleteResourceId}
                  onEdit={setEditResourceId}
                  {...resource}
                />
              ))}
            </Box>
            <Box display={"flex"} justifyContent="center" mt={4} mb={4}>
              <Pagination
                siblingCount={1}
                count={resourceData?.meta.last_page}
                page={resourceData?.meta.current_page}
                onChange={(e, page) => navigate({ search: `?page=${page}` })}
                renderItem={(item) => (
                  <PaginationItem
                    components={{ previous: ArrowLeft, next: ArrowRight }}
                    {...item}
                  />
                )}
              ></Pagination>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ResourcesPage;
