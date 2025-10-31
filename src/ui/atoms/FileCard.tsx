import DeleteIcon from "@mui/icons-material/Delete";
import PDFLogo from "@assets/images/pdf.svg";
import ImageLogo from "@assets/images/image-logo.svg";
import { NumberFormatter } from "@utils/numberFormatter";
import { Media } from "@models/Media";
import {
  Card,
  CardContent,
  CardProps,
  IconButton,
  Box,
  CardMedia,
  CardHeader,
  Typography,
  Container,
} from "@mui/material";
import { MoreVert } from '@mui/icons-material'
import { Stack } from "@mui/system";
import { Dropdown } from "./Dropdown";
import { useCallback } from "react";
import useEventListener from "@hooks/useEventListener";

interface FileCard extends CardProps {
  file: Media.MediaFile;
  onDelete: () => void;
}

const FileCard = ({ file, onDelete }: FileCard) => {
  const getColorAttach = (file: Media.MediaFile) => {
    return file.attached ? "#11da4322" : "#F2F2F2";
  };

  const openEditMediaModal = useCallback((media: Media.MediaFile) => {
    useEventListener.dispatchEvent("EditMediaButton", {
      media
    });
  }, []);

  return (
    <Card
      sx={{ position: "relative", p: 1, pt: 0.5, maxWidth: { lg: "264px" } }}
    >
      <CardHeader
        action={
          <Dropdown
            sx={{ background: "none" }}
            ButtonStyle={{ background: "none" }}
            hiddePlaceholderOnOpen={true}
            onlyIcon={true}
            options={[
              {
                label: "Edit",
                onClick: () => openEditMediaModal(file),
              },
              {
                label: "Delete",
                onClick: () => onDelete(),
              },
            ]}
            icon={<MoreVert />}
          />
        }
      />
      <Container>
        <Box
          display={"flex"}
          justifyContent="center"
          alignItems={"center"}
          width={96}
          height={96}
          mx={"auto"}
          p={3}
          boxSizing={"border-box"}
          borderRadius={4}
          sx={{
            background: file.file_extension === 'pdf' ? 'rgba(242, 190, 43, 0.2)' : `url(${file.url})`,
            backgroundSize: "cover"
          }}
        >
          {file.file_extension === 'pdf' && 
            <CardMedia
              component={"img"}
              image={PDFLogo}
              sx={{ objectFit: "contain" }}
              
            />
          }
        </Box>
      </Container>
      <CardContent sx={{ pb: "16px" }}>
        <Stack spacing={2}>
          <Typography
            component={"h2"}
            fontSize={{ xs: ".7rem", sm: ".7rem", md: "1rem" }}
            fontWeight={500}
            textAlign="center"
          >
            {file.file_name}
          </Typography>
          <Stack
            direction={"row"}
            justifyContent="space-between"
            width="100%"
            spacing={0.8}
            alignItems="center"
            boxSizing={"border-box"}
          >
            <Stack
              direction="row"
              alignItems={"center"}
              spacing={".5rem"}
              sx={{ alignItems: "center" }}
            >
              <Typography
                component={"strong"}
                fontWeight="bold"
                fontSize={".7rem"}
              >
                Filesize:
              </Typography>
              <Typography fontSize={".7rem"} component={"span"}>
                {NumberFormatter.file_size(file.file_size)}
              </Typography>
            </Stack>
            <Typography
              whiteSpace={"nowrap"}
              p={0.8}
              px={2}
              fontSize={{ xs: ".8rem", sm: ".8rem" }}
              bgcolor={getColorAttach(file)}
              borderRadius={1.25}
            >
              {file.attached ? "Attached" : "Not Attached"}
            </Typography>
          </Stack>
        </Stack>
        <Box flexDirection="row" display="flex" mt={3} gap={1} flexWrap="wrap">
          {file.tags?.map(tag => (
            <Typography
              whiteSpace={"nowrap"}
              p={0.2}
              px={0.5}
              fontSize={{ xs: ".8rem", sm: ".8rem" }}
              bgcolor="#FFECB6"
              borderRadius={1.25}
              key={tag}
            >
              {tag}
            </Typography>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export { FileCard };
