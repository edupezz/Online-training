import { Container, Link } from "@mui/material";
import { ContentSections } from "@models/Course/ContentSections";
import { Box } from "@mui/system";
import { TextPreFormatted } from "../../TextPreFormatted";
import { useRefRegisterFn } from "@lib/content-editor/hooks/useRefRegister";

type TextAndLinkProps = {
  editable?: boolean;
  data: Partial<ContentSections.TextAndLink["data"]>;
  register: useRefRegisterFn<Partial<ContentSections.TextAndLink["data"]>>;
};
const TextAndLink = ({
  editable,
  data: { link, text, label, styles, button_color, button_text_color },
  register,
}: TextAndLinkProps) => {
  return (
    <Box
      bgcolor={styles?.background_color ?? "#F8F8F8"}
      pt={styles?.padding_top ? `${styles.padding_top}px` : 4}
      pb={styles?.padding_bottom ? `${styles.padding_bottom}px` : 4}
    >
      <Container>
        <Box
          display={"flex"}
          alignItems="center"
          mx="auto"
          flexDirection={"row"}
          justifyContent="space-between"
          rowGap={"16px"}
          flexWrap="wrap"
        >
          <TextPreFormatted
            sx={{
              flex: 1,
              "&.MuiContainer-root": {
                px: 0,
              },
              width: "100%",
              m: 0,
              wordBreak: "break-word",
            }}
            color={styles?.color ?? "#000"}
            contentEditable={editable}
            suppressContentEditableWarning={editable}
            dangerouslySetInnerHTML={{ __html: text ?? "" }}
            ref={register && register("text")}
          />
          <Box
            flex={1}
            display="flex"
            justifyContent={"center"}
            alignItems="center"
          >
            <Link
              variant="button"
              target={"_blank"}
              href={link}
              bgcolor={
                button_color && button_color != "" ? button_color : "#000"
              }
              color={
                button_text_color && button_text_color !== ""
                  ? button_text_color
                  : "#fff"
              }
              sx={{
                px: 4,
                py: 1,
                borderRadius: 100,
                fontSize: "1.2rem",
                ":hover": { color: "#F2BE2B" },
              }}
            >
              {label}
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export { TextAndLink };
