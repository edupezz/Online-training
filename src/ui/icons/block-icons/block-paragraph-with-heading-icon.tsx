import { SvgIcon, SvgIconProps } from "@mui/material";

interface BlockParagraphWithHeadingIcon extends SvgIconProps {}

const BlockParagraphWithHeadingIcon = ({
  ...props
}: BlockParagraphWithHeadingIcon) => {
  return (
    <SvgIcon {...props}>
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M3.5 9.5H17.478"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.5 11.5H17.478"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.5 13.5H17.478"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.5 15.5H10.5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 6L17.8 6"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.42004 3H8V3.56728H7.53757V7.43272H8V8H6.42004V7.43272H6.90816V5.63522H4.09184V7.43272H4.57996V8H3V7.43272H3.46243V3.56728H3V3H4.57996V3.56728H4.09184V5.08113H6.90816V3.56728H6.42004V3Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export { BlockParagraphWithHeadingIcon };
