import { SvgIcon, SvgIconProps } from "@mui/material";

interface BlockParagraphIcon extends SvgIconProps {}

const BlockParagraphIcon = ({ ...props }: BlockParagraphIcon) => {
  return (
    <SvgIcon {...props}>
      <svg viewBox="0 0 15 9">
        <path
          d="M0.5 0.5H14.478"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0.5 2.5H14.478"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0.5 4.5H14.478"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0.5 6.5H14.478"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0.5 8.5H7.5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SvgIcon>
  );
};

export { BlockParagraphIcon };
