import { SvgIcon, SvgIconProps } from "@mui/material";

interface FileIcon extends SvgIconProps {}

const FileIcon = ({ ...props }: FileIcon) => {
  return (
    <SvgIcon viewBox="0 0 63 81" fill="none" {...props}>
      <path
        d="M7 3.5C3.1339 3.5 0 6.65 0 10.5V73.5C0 77.35 3.1339 80.5 7 80.5H56C59.8675 80.5 63 77.35 63 73.5V24.5L42 3.5H7Z"
        fill="black"
      />
      <path
        d="M7 0C3.1339 0 0 3.15 0 7V70C0 73.85 3.1339 77 7 77H56C59.8675 77 63 73.85 63 70V21L42 0H7Z"
        fill="#767676"
      />
      <path d="M63 21L42 0V14C42 17.85 45.1325 21 49 21H63Z" fill="black" />
    </SvgIcon>
  );
};

export { FileIcon };
