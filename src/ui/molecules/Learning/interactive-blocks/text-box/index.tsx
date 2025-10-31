import { Button, Container, Link, Stack, Typography } from "@mui/material";
import { ContentSections } from "@models/Course/ContentSections";
import { Box } from "@mui/system";
import { TextPreFormatted } from "../../TextPreFormatted";
import { useRefRegisterFn } from "@lib/content-editor/hooks/useRefRegister";
import { useForm } from "react-hook-form";
import { TextAreaResponsiveInput } from "@ui/atoms/text-area-responsive-input";

type TextBoxProps = {
  editable?: boolean;
  data: Partial<ContentSections.TextBox["data"]>;
  register: useRefRegisterFn<Partial<ContentSections.TextBox["data"]>>;
  onSubmit?: (data: { awnser: string }) => void;
};
const TextBox = ({
  editable,
  data: { button, question, styles },
  register,
  onSubmit,
}: TextBoxProps) => {
  const { handleSubmit, register: formRegister } = useForm<{
    awnser: string;
  }>();
  return (
    <Box
      bgcolor={styles?.background_color ?? "#F8F8F8"}
      pt={styles?.padding_top ? `${styles.padding_top}px` : 4}
      pb={styles?.padding_bottom ? `${styles.padding_bottom}px` : 4}
    >
      <Container>
        <Stack spacing={4}>
          <Typography component={"h2"} fontWeight={600}>
            {question?.header}
          </Typography>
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
            color={styles?.color ?? "#061235"}
            contentEditable={editable}
            suppressContentEditableWarning={editable}
            dangerouslySetInnerHTML={{ __html: question?.text ?? "" }}
            ref={register && register("question.text")}
          />
          <TextAreaResponsiveInput
            maxLength={254}
            placeholder="...type you response"
            border={"1px solid #9C9C9C"}
            minHeight={{
              xs: "calc(2.2rem*4)",
              sm: "calc(2.2rem*4)",
              md: "calc(3rem*4)",
            }}
            fontSize={{ xs: "1rem", sm: "1rem", md: "1rem" }}
            lineHeight={{ xs: "2.2rem", sm: "2.2rem", md: "3rem" }}
            fontWeight="600"
            color={"#262626"}
            {...formRegister("awnser")}
          />
          <Box
            flex={1}
            display="flex"
            justifyContent={"end"}
            alignItems="center"
          >
            <Button
              onClick={onSubmit ? handleSubmit(onSubmit) : undefined}
              sx={{
                bgcolor: button?.background ?? "#061235",
                color: button?.color ?? "#fff",
                px: 4,
                py: 1,
                borderRadius: 100,
                fontSize: "1.2rem",
                ":hover": { bgcolor: "#F2BE2B", color: "#061235" },
              }}
            >
              {button?.label}
            </Button>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export { TextBox };
