import { SvgIcon, SvgIconProps } from "@mui/material";

interface FormatH1Icon extends SvgIconProps {}

const FormatH1Icon = ({ ...props }: FormatH1Icon) => {
  return (
    <SvgIcon height="48" width="48" viewBox="0 0 48 48" {...props}>
      <path d="M8.3 35.1V12.95H13v8.7h7.3v-8.7H25V35.1h-4.7v-8.75H13v8.75Zm26.7 0V17.65h-4v-4.7h8.75V35.1Z" />
    </SvgIcon>
  );
};

export { FormatH1Icon };
