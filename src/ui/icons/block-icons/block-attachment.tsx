import { SvgIcon, SvgIconProps } from "@mui/material";

interface BlockAttachmentIcon extends SvgIconProps {}

const BlockAttachmentIcon = ({ ...props }: BlockAttachmentIcon) => {
  return (
    <SvgIcon {...props} viewBox="0 0 21 21" fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.4 14.8C5 14.8 3 12.8 3 10.4C3 8 5 6 7.4 6H15.8C17.56 6 19 7.44 19 9.2C19 10.96 17.56 12.4 15.8 12.4H9C7.88 12.4 7 11.52 7 10.4C7 9.28 7.88 8.4 9 8.4H15V9.6H9C8.52 9.6 8.2 9.92 8.2 10.4C8.2 10.88 8.52 11.2 9 11.2H15.8C16.92 11.2 17.8 10.32 17.8 9.2C17.8 8.08 16.92 7.2 15.8 7.2H7.4C5.64 7.2 4.2 8.64 4.2 10.4C4.2 12.16 5.64 13.6 7.4 13.6H15V14.8H7.4Z"
        fill="currentColor"
      />
    </SvgIcon>
  );
};

export { BlockAttachmentIcon };
