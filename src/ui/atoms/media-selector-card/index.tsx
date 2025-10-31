import { Media } from "@models/Media";
import { Add } from "@mui/icons-material";
import {
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { NumberFormatter } from "@utils/numberFormatter";
import { ImageLazyload } from "../image-lazy";
import { Box } from "@mui/system";

type MediaSelectorCardProps = {
  media: Media.MediaFile;
  onAdd: () => void;
};
const MediaSelectorCard = ({ media, onAdd }: MediaSelectorCardProps) => {
  return (
    <Card title="Card">
      <CardActions
        title={`Add ${media.file_name}`}
        sx={{
          display: "flex",
          justifyContent: "end",
        }}
      >
        <IconButton onClick={onAdd}>
          <Add />
        </IconButton>
      </CardActions>
      <CardHeader
        title={
          <Tooltip title={media.file_name}>
            <Typography fontSize={"0.8rem"} textAlign="center">
              {media.file_name}
            </Typography>
          </Tooltip>
        }
        sx={{
          ".MuiCardHeader-content": {
            maxWidth: "100%",
          },
          ".MuiCardHeader-title": {
            fontSize: "1rem",
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 1,
            WebkitBoxOrient: "vertical",
            maxWidth: "54ch",
          },
        }}
      />
      <CardMedia>
        <Box display={"flex"} justifyContent="center">
          <ImageLazyload
            src={`${import.meta.env.VITE_API_MEDIA}/media/${media.id}/view`}
            width="200px"
            height={"100px"}
          />
        </Box>
      </CardMedia>
      <CardContent>
        <Stack
          mx="auto"
          borderRadius={4}
          spacing={2}
          px={2}
          width="fit-content"
          direction="row"
          bgcolor={"#E1E1EC"}
          alignItems="center"
          color="#737395"
        >
          <Typography color="currentColor" fontWeight={600}>
            {media.file_extension.toUpperCase()}
          </Typography>
          <Divider
            sx={{
              height: "1rem",
              borderRightWidth: ".1rem",
              borderColor: "currentColor",
            }}
            variant="middle"
            orientation="vertical"
          />

          <Typography color="currentColor">
            {NumberFormatter.file_size(media.file_size)}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};

export { MediaSelectorCard };
