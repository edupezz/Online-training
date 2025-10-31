import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Paper, TableContainer, Typography } from "@mui/material";
import { ButtonOutlined } from "@ui/atoms/ButtonOulinent";
import { MenuDashIcon } from "@ui/icons/MenuDashIcon";
import { PageHeader } from "@ui/atoms/PageHeader";
import { StatusTag } from "@ui/atoms/StatusTag";
import { TableDefault } from "@ui/atoms/Table";
import { Dropdown } from "@ui/atoms/Dropdown";
import { Box, Container } from "@mui/system";
import { Add } from "@mui/icons-material";

import { CompanyService } from "@models/services/CompanyService";
import CompaniesService from "@services/API/Companies";
import { DateFormatter } from "@utils/dateFormatter";
import { useOnce } from "@hooks/useOnce";

import { LoadingBox } from "@ui/atoms/LoadingBox";
import { useHandlerError } from "@utils/useHadlerError";

const CompaniesList = () => {
  const navigate = useNavigate();
  const [listCompany, setListCompany] = useState<Array<CompanyService.Company>>(
    []
  );
  const [total, setTotal] = useState<number | null>(null);
  const [totalLearners, setTotalLearners] = useState<string | null>(null);

  const getList = useCallback(async () => {
    try {
      const response = await CompaniesService.get({
        page: 1,
        perPage: 10,
        orderBy: 'created_at',
        orderDirection: 'desc'
      });
      setListCompany(response.data);
      const count = response.data.reduce((acc, courses) => {
        return acc + (courses?.counts?.learners || 0);
      }, 0);
      setTotal(response.meta.total);
      setTotalLearners(
        count > 1000 ? `${(count / 1000).toFixed(1)}k` : `${count}`
      );
    } catch (error) {
      useHandlerError(error);
    }
  }, []);

  const deactivateCompany = useCallback(async (id: number, company: any) => {
    try {
      await CompaniesService.changeStatus(id, company);
      getList();
    } catch (error) {
      useHandlerError(error);
    }
  }, []);

  const { call: callGetList, isCalling } = useOnce(getList);

  useEffect(() => {
    callGetList();
  }, []);

  return (
    <Box>
      <PageHeader
        title="Companies"
        subTitle={
          !total ? `` : `${total} companies and ${totalLearners} learners`
        }
        titleIcon={<MenuDashIcon />}
        ActionComponent={
          <ButtonOutlined
            startIcon={<Add />}
            onClick={() => {
              navigate("create");
            }}
          >
            Add company
          </ButtonOutlined>
        }
      />
      {(isCalling && <LoadingBox />) || (
        <Container>
          <Paper sx={{ p: "35px", mt: "45px" }} elevation={0}>
            <TableContainer>
              <TableDefault
                action={(data) => (
                  <Dropdown
                    data={data}
                    options={[
                      {
                        label: "Edit",
                        onClick: (d) => navigate(`edit/${d?.id}`),
                      },
                      {
                        label: (data) => {
                          return data?.status.value === 0
                            ? "Activate"
                            : "Deactivate";
                        },
                        onClick: (d) => deactivateCompany(d!.id, d!.status),
                      },
                    ]}
                  />
                )}
                headers={[
                  { lable: "Name", key: "company_name" },
                  { lable: "Learners", key: "counts" },
                  { lable: "Status", key: "status" },
                  { lable: "Start date", key: "created_at" },
                ]}
                data={listCompany}
                customTableCells={{
                  company_name: ({ company_name, id }) => (
                    <Link to={`${id}`}>
                      <Typography
                        fontFamily={"Montserrat"}
                        fontWeight={600}
                        color="#000"
                      >
                        {company_name}
                      </Typography>
                    </Link>
                  ),
                  counts: ({ counts }) => (
                    <Typography textAlign="center">
                      {counts.learners}
                    </Typography>
                  ),
                  created_at: ({ created_at }) =>
                    DateFormatter.short(new Date(created_at)),
                  status: ({ status }) => (
                    <StatusTag status={status.description} />
                  ),
                }}
              />
            </TableContainer>
          </Paper>
        </Container>
      )}
    </Box>
  );
};

export { CompaniesList };
