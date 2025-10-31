import {
  Add,
  ArrowLeft,
  ArrowRight,
  InsertDriveFileOutlined,
} from "@mui/icons-material";
import {
  Box,
  Link,
  Pagination,
  PaginationItem,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Container } from "@mui/system";
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import ImportExportIcon from "@mui/icons-material/ImportExport";
import ErrorIcon from "@mui/icons-material/Error";
import { StatusEnum } from "@models/Status";
import { DateFormatter } from "@utils/dateFormatter";
import { ButtonOutlined } from "@ui/atoms/ButtonOulinent";
import { Dropdown } from "@ui/atoms/Dropdown";

import { PageHeader } from "@ui/atoms/PageHeader";
import { SimpleModal } from "@ui/atoms/SimpleModal";
import { StatusTag } from "@ui/atoms/StatusTag";
import { TableDefault } from "@ui/atoms/Table";
import { Title } from "@ui/atoms/Title";
import { ImportLearnersForm } from "./ImportLearnersForm";
import LearnersService from "@services/API/LearnersService";
import { LearnersModelService } from "@models/services/LearnersService";
import { useQuery } from "react-query";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import CompaniesService from "@services/API/Companies";
import { useHandlerError } from "@utils/useHadlerError";
import { useOnce } from "@hooks/useOnce";
import { CompanyService } from "@models/services/CompanyService";
import { TagModelService } from "@models/services/TagService";
import TagService from "@services/API/TagService";
import { MultiSelector } from "@ui/atoms/MultiSelector";
import { ButtonDefault } from "@ui/atoms/Button";
import { InputForm } from "@ui/atoms/InputForm";
import { ClipBoard } from "@ui/atoms/ClipBoard";

const LearnerPerCompanyList = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [openSAML, setOpenSAML] = useState(false);
  const [page, setPage] = useState<CompanyService.Company | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  const [importError, setImportError] = useState(false);
  const [listTags, setListTags] = useState<TagModelService.TagModel[]>([]);

  const [searchParams, setSearchParams] = useSearchParams();
  const pageList = searchParams.get("page")
    ? Number(searchParams.get("page"))
    : 1;
  const tags = searchParams.get("tags");
  const {
    isLoading,
    isFetching,
    data: learnersData,
    refetch,
  } = useQuery<LearnersModelService.getLearnerResponse>(
    ["learners", pageList, tags],
    async () => {
      let filterTags = tags
        ? { "filters[tags][]": tags.includes("all") ? [] : tags.split(",") }
        : {};
      if (id) {
        const res = await LearnersService.get(parseInt(id), {
          page: pageList,
          perPage: 10,
          orderBy: "created_at",
          orderDirection: "desc",
          ...filterTags,
        });
        return res;
      } else {
        return {} as LearnersModelService.getLearnerResponse;
      }
    },
    {
      refetchOnWindowFocus: false,
    }
  );

  useQuery(
    ["status"],
    async () => {
      if (id) {
        try {
          const response = await LearnersService.getImportStatus(parseInt(id));
          setIsImporting(!response.finished);
          setImportError(response.failed > 0);
          if (response.finished) {
            refetch();
          }
          return response.finished;
        } catch (error: any) {
          setIsImporting(false);
          setImportError(false);
          return error?.response?.data?.message === "Register not found."
            ? true
            : false;
        }
      }
    },
    {
      refetchInterval: (data) => (data ? 0 : 5000),
      refetchIntervalInBackground: true,
      refetchOnWindowFocus: false,
    }
  );

  const handlerOpenModal = useCallback(() => {
    setOpen(true);
  }, []);
  const handlerCloseModal = useCallback(() => {
    setOpen(false);
  }, []);

  const handlerOpenSAMLModal = useCallback(() => {
    setOpenSAML(true);
  }, []);
  const handlerCloseSAMLModal = useCallback(() => {
    setOpenSAML(false);
  }, []);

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

  const getCompany = useCallback(async () => {
    if (id) {
      try {
        const response = await CompaniesService.getById(parseInt(id));
        setPage(response.data);
      } catch (error) {
        useHandlerError(error);
      }
    }
  }, []);

  const getTagsList = useCallback(async () => {
    try {
      const response = await TagService.get({ "filters[types][]": "user" });
      setListTags(response.data);
    } catch (error) {
      useHandlerError(error);
    }
  }, []);

  const { call: callGetCompany, isCalling: isCallingCompany } =
    useOnce(getCompany);
  const { call: callGetTagsList, isCalling: isTagsCalling } =
    useOnce(getTagsList);

  useEffect(() => {
    callGetCompany();
    callGetTagsList();
  }, []);

  const deactivateCompany = useCallback(async (id: number, company: any) => {
    try {
      await CompaniesService.changeStatus(id, company);
      getCompany();
    } catch (error) {
      useHandlerError(error);
    }
  }, []);

  const handleIsImporting = useCallback((value: boolean) => {
    setIsImporting(value);
  }, []);

  const handleDownloadFileError = useCallback(
    async (e: React.MouseEvent<HTMLLabelElement, MouseEvent>) => {
      e.preventDefault();
      if (id) {
        await LearnersService.getImportError(parseInt(id)).then((response) => {
          const url = window.URL.createObjectURL(new Blob([response]));
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", `learners_import_error.csv`);
          document.body.appendChild(link);
          link.click();
          link?.parentNode?.removeChild(link);
        });
      }
    },
    [id]
  );

  const handleTags = useCallback((values: string[]) => {
    changeSearchParams("tags", values.join(","));
  }, []);

  if (!page)
    return (
      <Box>
        {isCallingCompany ? (
          <LoadingBox />
        ) : (
          <PageHeader title={`Company not found`} />
        )}
      </Box>
    );
  return (
    <Box>
      <Stack direction={"column"}>
        <PageHeader
          title={page.company_name}
          subTitleComponent={
            <Box py={2} display="flex" flexDirection="row" gap={2} pl="46px">
              <StatusTag
                status={page?.status?.description}
                border={1}
                borderRadius={1}
                borderColor={"#CDCDCD"}
                maxWidth="fit-content"
                p={1}
              />
              {page.auth_type === "saml2" && (
                <ButtonDefault
                  sx={{ maxHeight: 2 }}
                  onClick={handlerOpenSAMLModal}
                >
                  SAML Details
                </ButtonDefault>
              )}
            </Box>
          }
          ActionComponent={
            <Dropdown
              data={page}
              options={[
                {
                  label: "Edit",
                  onClick: (d) => navigate(`../edit/${d!.id}`),
                },
                {
                  label: (d) => {
                    return d?.status.value === 0 ? "Activate" : "Deactivate";
                  },
                  onClick: (d) => deactivateCompany(d!.id, d!.status),
                },
              ]}
            />
          }
        />
        {isLoading || isFetching ? (
          <LoadingBox />
        ) : (
          <Container>
            <Paper sx={{ p: "35px", mt: "45px" }} elevation={0}>
              <Stack spacing={4} mb={4}>
                <Box
                  display={"flex"}
                  justifyContent="space-between"
                  alignItems={"center"}
                >
                  <Title>Learner</Title>
                  <Box
                    display={"flex"}
                    justifyContent="center"
                    alignItems={"center"}
                    gap={4}
                  >
                    {isImporting && (
                      <Box
                        display={"flex"}
                        justifyContent="center"
                        alignItems={"center"}
                        py={0.5}
                        px={3}
                        height={32}
                        borderRadius={80}
                        sx={{
                          backgroundColor: "#F1FFFA",
                        }}
                      >
                        <Typography color="#061235" fontWeight={500}>
                          Upload Status:
                        </Typography>
                        <ImportExportIcon
                          fontSize="small"
                          sx={{
                            color: "#B8C4BB",
                            marginLeft: 0.75,
                            marginRight: 0.25,
                          }}
                        />
                        <Typography color="#373747">
                          Importing learners
                        </Typography>
                      </Box>
                    )}
                    {!isImporting && importError && (
                      <Box
                        display={"flex"}
                        justifyContent="center"
                        alignItems={"center"}
                        py={0.5}
                        px={3}
                        height={32}
                        borderRadius={80}
                        sx={{
                          backgroundColor: "#F1FFFA",
                        }}
                      >
                        <Typography color="#061235" fontWeight={500}>
                          Upload Status:
                        </Typography>
                        <ErrorIcon
                          fontSize="small"
                          sx={{
                            color: "#FA2505",
                            marginLeft: 0.75,
                            marginRight: 0.25,
                          }}
                        />
                        <Typography color="#373747">
                          {"There has been  an error! "}
                          <Typography
                            component={"label"}
                            sx={{ cursor: "pointer" }}
                            fontWeight={600}
                            color="#1903D1"
                            onClick={(e) => handleDownloadFileError(e)}
                          >
                            Download error file
                          </Typography>
                        </Typography>
                      </Box>
                    )}
                    {!isImporting && !importError && (
                      <Link
                        display={"flex"}
                        justifyContent="center"
                        alignItems={"center"}
                        gap={0.5}
                        sx={{ textDecoration: "underline", cursor: "pointer" }}
                        fontSize={14}
                        href="../../learners-template.csv"
                        download="learners-template.csv"
                        target="_blank"
                      >
                        <InsertDriveFileOutlined fontSize="small" />
                        Download CSV template
                      </Link>
                    )}
                    {!isImporting && (
                      <ButtonOutlined
                        startIcon={<Add />}
                        onClick={handlerOpenModal}
                      >
                        Import Learners
                      </ButtonOutlined>
                    )}
                  </Box>
                </Box>
              </Stack>
              <Stack direction={"row"} spacing={2} alignItems="center" my={3}>
                <Typography
                  sx={{ fontFamily: "Montserrat", fontWeight: "400" }}
                >
                  Filter:
                </Typography>
                <MultiSelector
                  placeholder="All tags"
                  options={listTags}
                  labelKey={"name"}
                  valueKey={"name"}
                  getValues={handleTags}
                  defaultValue={tags ? tags.split(",") : ["all"]}
                />
              </Stack>
              {learnersData?.data && learnersData?.data.length > 0 ? (
                <>
                  <TableDefault
                    data={learnersData?.data || []}
                    headers={[
                      { lable: "Name", key: "first_name" },
                      { key: "main_course", lable: "Course" },
                      { key: "tags", lable: "Tags" },
                      { key: "progress", lable: "Progress" },
                      { key: "email", lable: "Email" },
                      { key: "status", lable: "Status" },
                      { key: "started_journey", lable: "Start" },
                    ]}
                    customTableCells={{
                      first_name: ({ first_name, last_name }) => (
                        <Typography
                          fontFamily={"Montserrat"}
                          fontWeight={500}
                          color="#000"
                        >
                          {`${first_name} ${last_name}`}
                        </Typography>
                      ),
                      main_course: ({ main_course }) =>
                        main_course?.title || " - ",
                      progress: ({ progress }) => `${progress || 0}%`,
                      started_journey: ({ started_journey }) =>
                        started_journey
                          ? DateFormatter.short(new Date(started_journey))
                          : " - ",
                      status: ({ status }) => (
                        <StatusTag
                          showLabel={false}
                          status={status?.description}
                        />
                      ),
                      tags: ({ tags }) => (
                        <Box
                          gap={1}
                          display="flex"
                          flexDirection="row"
                          flexWrap={"wrap"}
                        >
                          {tags.map((tag) => (
                            <Typography
                              whiteSpace={"nowrap"}
                              p={0.1}
                              px={0.25}
                              fontSize={{ xs: ".8rem", sm: ".8rem" }}
                              bgcolor="#FFECB6"
                              borderRadius={1.25}
                              key={tag.id}
                            >
                              {tag.name}
                            </Typography>
                          ))}
                        </Box>
                      ),
                    }}
                  />
                </>
              ) : (
                <Box
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"center"}
                  px={4}
                  py={8}
                >
                  <Typography fontWeight={500} fontSize={28}>
                    Currently, there are no learners in this company.
                  </Typography>
                </Box>
              )}
            </Paper>
            {learnersData?.data && learnersData?.data.length > 1 && (
              <Box display={"flex"} justifyContent="center" mt={4} mb={4}>
                <Pagination
                  siblingCount={1}
                  count={learnersData?.meta?.last_page}
                  page={learnersData?.meta?.current_page}
                  onChange={(e, page) =>
                    changeSearchParams("page", page.toString())
                  }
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
        )}
      </Stack>
      <SimpleModal
        open={open}
        onClose={handlerCloseModal}
        aria-labelledby="modal-modal-ImportLearners"
      >
        <ImportLearnersForm
          onCancel={handlerCloseModal}
          companyId={parseInt(id || "0")}
          handleIsImporting={handleIsImporting}
          listTags={listTags}
        />
      </SimpleModal>
      {page?.saml2 && (
        <SimpleModal open={openSAML} onClose={handlerCloseSAMLModal}>
          <Box
            bgcolor={"#fff"}
            sx={{
              width: "100%",
              py: "60px",
              px: "64px",
              borderRadius: 3,
              maxWidth: "452px",
              maxHeight: "70vh",
              overflowY: "auto",
            }}
          >
            <Stack spacing={5}>
              <Title>SAML Details</Title>
              <Stack spacing={2}>
                <Box
                  gap={1}
                  alignItems="flex-end"
                  justifyContent="space-between"
                  display="flex"
                  flexDirection="row"
                  width="100%"
                >
                  <InputForm
                    boxStyles={{
                      width: "100%",
                    }}
                    label="Identity ID"
                    disabled
                    value={page?.saml2?.identity_id}
                  />
                  <ClipBoard value={page?.saml2?.identity_id || ""} />
                </Box>
                <Box
                  gap={1}
                  alignItems="flex-end"
                  justifyContent="space-between"
                  display="flex"
                  flexDirection="row"
                  width="100%"
                >
                  <InputForm
                    boxStyles={{
                      width: "100%",
                    }}
                    label="Callback URL"
                    disabled
                    value={page?.saml2?.callback_url}
                  />
                  <ClipBoard value={page?.saml2?.callback_url || ""} />
                </Box>
                <Box
                  gap={1}
                  alignItems="flex-end"
                  justifyContent="space-between"
                  display="flex"
                  flexDirection="row"
                  width="100%"
                >
                  <InputForm
                    boxStyles={{
                      width: "100%",
                    }}
                    label="Login URL"
                    disabled
                    value={page?.saml2?.login_url}
                  />
                  <ClipBoard value={page?.saml2?.login_url || ""} />
                </Box>
                <Box
                  gap={1}
                  alignItems="flex-end"
                  justifyContent="space-between"
                  display="flex"
                  flexDirection="row"
                  width="100%"
                >
                  <InputForm
                    boxStyles={{
                      width: "100%",
                    }}
                    label="Logout URL"
                    disabled
                    value={page?.saml2?.logout_url}
                  />
                  <ClipBoard value={page?.saml2?.logout_url || ""} />
                </Box>
                <ButtonDefault onClick={handlerCloseSAMLModal}>
                  Ok
                </ButtonDefault>
              </Stack>
            </Stack>
          </Box>
        </SimpleModal>
      )}
    </Box>
  );
};

export { LearnerPerCompanyList };
