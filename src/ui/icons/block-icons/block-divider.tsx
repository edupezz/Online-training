import { SvgIcon, SvgIconProps } from "@mui/material";

interface BlockDividerIcon extends SvgIconProps {}

const BlockDividerIcon = ({ ...props }: BlockDividerIcon) => {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24" fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.42969 11.428C3.42969 10.7968 3.94136 10.2852 4.57254 10.2852H19.4297C20.0609 10.2852 20.5725 10.7968 20.5725 11.428C20.5725 12.0592 20.0609 12.5709 19.4297 12.5709H4.57254C3.94136 12.5709 3.42969 12.0592 3.42969 11.428Z"
        fill="currentColor"
      />
    </SvgIcon>
  );
};

export { BlockDividerIcon };
