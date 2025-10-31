import { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import AdminUserService from "@services/API/AdminUserService";
import { useHandlerError } from "@utils/useHadlerError";
import { DateFormatter } from "@utils/dateFormatter";
import AuthService from "@services/API/AuthService";

import { ResetPasswordDialog } from "@ui/molecules/TeamMembers/ResetPasswordDialog";
import { DeleteDialog } from "@ui/molecules/TeamMembers/DeleteDialog";
import { ButtonOutlined } from "@ui/atoms/ButtonOulinent";
import { MenuDashIcon } from "@ui/icons/MenuDashIcon";
import { PageHeader } from "@ui/atoms/PageHeader";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { TableDefault } from "@ui/atoms/Table";
import { Dropdown } from "@ui/atoms/Dropdown";
import { Box, Container } from "@mui/system";
import { Add, ArrowLeft, ArrowRight } from "@mui/icons-material";

import useEventListener from "@hooks/useEventListener";
import { AdminUser } from "@models/AdminUser";
import { useToast } from "@hooks/useToast";
import {
  Avatar,
  Pagination,
  PaginationItem,
  Paper,
  Stack,
  TableContainer,
  Typography,
} from "@mui/material";
import useAuth from "@hooks/useAuth";
import { useQuery } from "react-query";
import { AdminUserServiceTypes } from "@models/services/AdminUserService";

const TeamMembersList = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [quantity, setQuantity] = useState<Number>();
  const [selectId, setSelectedId] = useState<number | undefined>();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const page = searchParams.get("page") ? Number(searchParams.get("page")) : 1;
  const {
    isLoading,
    isFetching,
    data: listUsers,
    refetch,
  } = useQuery<AdminUserServiceTypes.ListUsersOutput>(
    ["resources", page],
    async () => {
      const response = await AdminUserService.get({
        page: page,
        perPage: 10,
        orderBy: "created_at",
        orderDirection: "desc",
      });
      setQuantity(response.meta.total);
      return response;
    },
    {
      refetchOnWindowFocus: false,
    }
  );

  const resetPassword = useCallback((email: string) => {
    try {
      AuthService.forgotPassword({ email }).then(() => {
        useEventListener.dispatchEvent("password-reset-submit", {});
      });
    } catch (error) {
      useHandlerError(error);
    }
  }, []);

  const handlerCancel = useCallback(() => {
    setSelectedId(undefined);
  }, []);

  const handlerDelete = useCallback(async () => {
    if (selectId === undefined) return;
    try {
      await AdminUserService.deleteAdminUser(selectId);
      toast({
        title: "Success!",
        message: "User has been deleted",
        type: "success",
      });
      setSelectedId(undefined);
      refetch();
    } catch (error) {
      useHandlerError(error);
    }
  }, [selectId]);

  const handlerDeleteTeamMember = useCallback((adminUser: AdminUser) => {
    setSelectedId(adminUser.id);
  }, []);

  const actionOptions = useCallback(
    (admin: AdminUser | undefined) => {
      if (admin?.id === user?.id) {
        return [
          {
            label: "Edit",
            onClick: (d: AdminUser | undefined) => navigate(`edit/${d!.id}`),
          },
          {
            label: "Reset password",
            onClick: (adminUser: AdminUser | undefined) =>
              resetPassword(adminUser!.email),
          },
        ];
      } else {
        return [
          {
            label: "Edit",
            onClick: (d: AdminUser | undefined) => navigate(`edit/${d!.id}`),
          },
          {
            label: "Reset password",
            onClick: (adminUser: AdminUser | undefined) =>
              resetPassword(adminUser!.email),
          },
          {
            label: "Delete",
            onClick: (adminUser: AdminUser | undefined) =>
              handlerDeleteTeamMember(adminUser!),
          },
        ];
      }
    },
    [user]
  );

  return (
    <Box>
      <>
        <PageHeader
          title="Team members"
          subTitle={!isLoading && !isFetching ? `${quantity} members` : " "}
          titleIcon={<MenuDashIcon />}
          ActionComponent={
            <ButtonOutlined
              startIcon={<Add />}
              onClick={() => {
                navigate("create");
              }}
            >
              Add member
            </ButtonOutlined>
          }
        />

        <Container>
          <Paper sx={{ p: "35px", mt: "45px" }} elevation={0}>
            {!isLoading && !isFetching ? (
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "stretch",
                  justifyContent: "flex-start",
                }}
              >
                <TableContainer>
                  <TableDefault
                    actionLabel=""
                    action={(listUsers) => (
                      <Dropdown
                        data={listUsers}
                        placeholder="Options"
                        options={actionOptions(listUsers)}
                      />
                    )}
                    headers={[
                      { lable: "Name", key: "first_name" },
                      { lable: "Email", key: "email" },
                      { lable: "Created date", key: "created_at" },
                      { lable: "Last access", key: "last_login" },
                    ]}
                    data={listUsers?.data || []}
                    customTableCells={{
                      first_name: ({ first_name, avatar, last_name }) => (
                        <Stack
                          direction={"row"}
                          spacing={2}
                          display={"flex"}
                          alignItems="center"
                        >
                          <Avatar src={avatar} />
                          <Typography
                            fontFamily={"Montserrat"}
                            fontWeight={600}
                            color="#000"
                          >
                            {`${first_name} ${last_name}`}
                          </Typography>
                        </Stack>
                      ),
                      created_at: ({ created_at }) =>
                        DateFormatter.short(new Date(created_at)),
                      last_login: ({ last_login }) =>
                        last_login
                          ? DateFormatter.short(new Date(last_login))
                          : " - ",
                    }}
                  />
                </TableContainer>
                <Box display={"flex"} justifyContent="center" mt={4} mb={4}>
                  <Pagination
                    siblingCount={1}
                    count={listUsers?.meta.last_page}
                    page={listUsers?.meta.current_page}
                    onChange={(e, page) =>
                      navigate({ search: `?page=${page}` })
                    }
                    renderItem={(item) => (
                      <PaginationItem
                        components={{ previous: ArrowLeft, next: ArrowRight }}
                        {...item}
                      />
                    )}
                  />
                </Box>
              </Box>
            ) : (
              <LoadingBox />
            )}
          </Paper>
        </Container>
        <ResetPasswordDialog />
        <DeleteDialog
          open={selectId !== undefined}
          onAccept={handlerDelete}
          onCancel={handlerCancel}
        />
      </>
    </Box>
  );
};

export { TeamMembersList };
