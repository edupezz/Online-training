import {
  Box,
  Card,
  CardActions,
  CardContent,
  IconButton,
  Typography,
} from "@mui/material";
import ThreeSixtyIcon from "@mui/icons-material/ThreeSixty";
import { ContentSections } from "@models/Course/ContentSections";
import { TextPreFormatted } from "../../TextPreFormatted";
import { useBlockContext } from "@lib/content-editor/hooks/useBlockContext";

interface FlashCardProps extends ContentSections.FlashCard {
  id: number;
  onFlip: (index: number) => () => void;
  flipped: boolean;
}

const FlashCard = ({ id, flipped, onFlip, front, back }: FlashCardProps) => {
  const { register, editable: iseditable } =
    useBlockContext<"flash-cards-grid">();
  const editable = iseditable ?? false;
  return (
    <Box
      flexBasis={"300px"}
      position="relative"
      minHeight={"300px"}
      sx={{
        transition: "all .4s ease-in-out",
        rotate: flipped ? "Y 180deg" : "Y 0",
        scale: { md: flipped ? "1.025" : "1" },
        zIndex: flipped ? "2" : "1",
        transformStyle: "preserve-3d",
      }}
    >
      <Card
        sx={{
          display: "flex",
          flexDirection: "column",
          position: "absolute",
          aspectRatio: "1/1",
          width: "100%",
          height: "300px",
          zIndex: 2,
          backfaceVisibility: "hidden",
        }}
        elevation={5}
      >
        <Box width={"100%"} bgcolor="#72CFCF" height={5} />
        <CardContent
          sx={{
            backgroundImage:
              front?.type === "full-card-image"
                ? `url(${
                    front.media?.id
                      ? `${import.meta.env.VITE_API_MEDIA}/media/${
                          front.media.id
                        }/view`
                      : front.background_image
                  })`
                : "",
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            flex: 1,
            color: "#000",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {front?.type === "text" && (
            <Typography fontSize="2rem" fontWeight={600}>
              {front.text}
            </Typography>
          )}
        </CardContent>
        <CardActions
          sx={{
            position: "absolute",
            width: "100%",
            bottom: 0,
            right: 0,
            mt: "auto",
            justifyContent: "flex-end",
          }}
        >
          <IconButton onClick={onFlip(id)} sx={{ ml: "auto" }}>
            <ThreeSixtyIcon />
          </IconButton>
        </CardActions>
      </Card>
      <Card
        sx={{
          background:
            back?.type === "full-card-image"
              ? `url(${
                  back.media?.id
                    ? `${import.meta.env.VITE_API_MEDIA}/media/${
                        back.media.id
                      }/view`
                    : back.background_image
                })`
              : "#DEDEDE",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          display: "flex",
          flexDirection: "column",
          position: "absolute",
          aspectRatio: "1/1",
          width: "100%",
          height: "300px",
          transformStyle: "preserve-3d",
          zIndex: 1,
          rotate: "Y 180deg",
          backfaceVisibility: "hidden",
        }}
        elevation={5}
      >
        <CardContent
          sx={{
            flex: 1,
            color: "#000",
            display: "flex",
            alignItems: "center",
            overflowY: "clip",
          }}
        >
          {back?.type === "text" && (
            <TextPreFormatted
              px={2}
              fontSize="2rem"
              fontWeight={600}
              dangerouslySetInnerHTML={{ __html: back.text ?? "" }}
              sx={{ overflowY: "auto", fontSize: "1rem" }}
              maxHeight={"90%"}
              width="100%"
              ref={register && register(`cards.${id}.content`)}
              contentEditable={editable}
              suppressContentEditableWarning={editable}
            />
          )}
        </CardContent>
        <CardActions
          sx={{
            position: "absolute",
            width: "100%",
            bottom: 0,
            right: 0,
            mt: "auto",
            justifyContent: "flex-end",
          }}
        >
          <IconButton sx={{ ml: "auto" }} onClick={onFlip(id)}>
            <ThreeSixtyIcon />
          </IconButton>
        </CardActions>
      </Card>
    </Box>
  );
};

export { FlashCard };
