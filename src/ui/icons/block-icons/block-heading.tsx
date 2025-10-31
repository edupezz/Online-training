import { SvgIcon, SvgIconProps } from "@mui/material";

interface BlockHeadingIcon extends SvgIconProps {}

const BlockHeadingIcon = ({ ...props }: BlockHeadingIcon) => {
  return (
    <SvgIcon {...props}>
      <svg viewBox="0 0 21 21" fill="none">
        <path
          d="M12 11L17.8 11"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.42004 8H8V8.56728H7.53757V12.4327H8V13H6.42004V12.4327H6.90816V10.6352H4.09184V12.4327H4.57996V13H3V12.4327H3.46243V8.56728H3V8H4.57996V8.56728H4.09184V10.0811H6.90816V8.56728H6.42004V8Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export { BlockHeadingIcon };
