import { useCallback, useState, forwardRef } from "react";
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

interface FlashCardOnStackProps extends Partial<ContentSections.FlashCard> {
  index: number;
}

const FlashCardOnStack = forwardRef<HTMLDivElement, FlashCardOnStackProps>(
  ({ index, back, front }: FlashCardOnStackProps, ref) => {
    const [flipped, setFlipped] = useState(false);
    const { editable: isEditable, register } =
      useBlockContext<"flash-cards-stack">();
    const editable = isEditable ?? false;

    const flip = useCallback(() => {
      setFlipped((old) => !old);
    }, []);
    return (
      <Box
        flexBasis={"480px"}
        position="relative"
        minHeight={"480px"}
        sx={{
          transition: "all .4s ease-in-out",
          rotate: flipped ? "Y 180deg" : "Y 0",
          scale: { md: flipped ? "1.025" : "1" },
          zIndex: flipped ? "2" : "1",
          transformStyle: "preserve-3d",
        }}
        ref={ref}
      >
        <Card
          sx={{
            display: "flex",
            flexDirection: "column",
            position: "absolute",
            aspectRatio: "1/1",
            width: "100%",
            height: "480px",
            zIndex: 2,
            backfaceVisibility: "hidden",
          }}
          elevation={5}
        >
          <Box width={"100%"} bgcolor="#72CFCF" height={5} />
          <CardContent
            sx={{
              background:
                front && front.type === "full-card-image"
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
              <Typography fontSize="2rem" fontWeight={600} textAlign="center">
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
            <IconButton
              onClick={flip}
              sx={{
                ml: "auto",
                background: "#fff",
                ":hover": { background: "#F2BE2B" },
              }}
            >
              <ThreeSixtyIcon />
            </IconButton>
          </CardActions>
        </Card>
        <Card
          sx={{
            background:
              back && back.type === "full-card-image"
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
            height: "100%",
            transformStyle: "preserve-3d",
            zIndex: 1,
            rotate: "Y 180deg",
            backfaceVisibility: "hidden",
            textRendering: "optimizeLegibility",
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
                contentEditable={editable}
                suppressContentEditableWarning={editable}
                ref={register && register(`cards.${index}.content`)}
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
            <IconButton
              sx={{
                ml: "auto",
                background: "#F2BE2B",
                ":hover": { background: "#fff" },
              }}
              onClick={flip}
            >
              <ThreeSixtyIcon />
            </IconButton>
          </CardActions>
        </Card>
      </Box>
    );
  }
);

export { FlashCardOnStack };
