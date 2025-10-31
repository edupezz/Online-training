import MoreVertIcon from "@mui/icons-material/MoreVert";
import { Box, Divider, Link, Typography, Tooltip } from "@mui/material";

import { Dropdown } from "@ui/atoms/Dropdown";
import { Stack } from "@mui/system";
import { Resource } from "@models/Resource";

interface ResourceCardProps extends Resource {
  onDelete: (id: number) => () => void;
  onEdit: (id: number) => () => void;
}

const ResourceCard = ({
  media,
  description,
  id,
  title,
  onDelete,
  onEdit,
}: ResourceCardProps) => {
  return (
    <Stack
      sx={{
        borderRadius: "10px",
        background: "#fff",
        position: "relative",
        maxWidth: "264px",
        minHeight: "358px",
        overflowY: "hidden",
        aspectRatio: "1/1",
      }}
      key={id}
      py={3.25}
      spacing={2}
      maxHeight={"400px"}
    >
      <Box display={"flex"} justifyContent={"end"} px={1.5}>
        <Dropdown
          sx={{ background: "none" }}
          ButtonStyle={{ background: "none" }}
          hiddePlaceholderOnOpen={true}
          onlyIcon={true}
          options={[
            {
              label: "Edit",
              onClick: onEdit(id),
            },
            {
              label: "Delete",
              onClick: onDelete(id),
            },
          ]}
          icon={<MoreVertIcon />}
        />
      </Box>
      <Stack spacing={1.5} px={3}>
        <Tooltip title={title} placement="top">
          <Typography
            component={"h3"}
            fontSize="1.375rem"
            lineHeight={"1.625rem"}
            fontWeight={600}
            maxWidth="200px"
            mb={0.5}
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {title}
          </Typography>
        </Tooltip>
        <Tooltip title={media?.file_name ?? ""} arrow>
          <Link
            display={"flex"}
            paddingX={2}
            paddingY={0.75}
            borderRadius={10}
            alignItems="center"
            justifyContent="flex-start"
            bgcolor={"#E1E1EC"}
            download={media?.file_name}
            href={media?.url}
            target="_blank"
            sx={{
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            <Typography
              fontSize={".8rem"}
              fontWeight={600}
              sx={{ textTransform: "uppercase" }}
              color="#737395"
            >
              {media?.file_extension}
            </Typography>
            <Divider
              orientation="vertical"
              flexItem
              sx={{ mx: 1, borderWidth: 1 }}
            />
            <Typography
              fontSize={".8rem"}
              color="#737395"
              maxWidth={"100%"}
              sx={{ textOverflow: "ellipsis", overflowX: "hidden" }}
            >
              {media?.file_name}
            </Typography>
          </Link>
        </Tooltip>
        <Typography
          component={"p"}
          fontSize={"1.125rem"}
          fontWeight={600}
          color="#373747"
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          {description}
        </Typography>
      </Stack>
    </Stack>
  );
};

export { ResourceCard };
