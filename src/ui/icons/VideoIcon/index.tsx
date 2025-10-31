import { SvgIcon, SvgIconProps } from "@mui/material";

interface VideoIcon extends SvgIconProps {}

const VideoIcon = ({ ...props }: VideoIcon) => {
  return (
    <SvgIcon {...props}>
      <svg
        width="24"
        height="21"
        viewBox="0 0 24 21"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M23.0936 5.87988L17.2321 8.81988V12.1799L23.0936 15.1199V5.87988Z"
          stroke="currentColor"
          strokeMiterlimit="10"
          strokeLinecap="round"
        />
        <path
          d="M17.2321 15.1202C17.2321 16.048 16.4245 16.8002 15.4285 16.8002H3.25449C2.25847 16.8002 1.45093 16.048 1.45093 15.1202V5.8802C1.45093 4.95242 2.25847 4.2002 3.25449 4.2002H15.4285C16.4245 4.2002 17.2321 4.95242 17.2321 5.8802V15.1202Z"
          stroke="currentColor"
          strokeMiterlimit="10"
          strokeLinecap="round"
        />
      </svg>
    </SvgIcon>
  );
};

export { VideoIcon };
