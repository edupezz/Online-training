import { SvgIcon, SvgIconProps } from "@mui/material";

interface QuizIcon extends SvgIconProps {}

const QuizIcon = ({ ...props }: QuizIcon) => {
  return (
    <SvgIcon {...props}>
      <svg
        width="21"
        height="22"
        viewBox="0 0 21 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5.29419 6.68164H1V21.4537H5.29419V6.68164Z"
          stroke="currentColor"
          strokeMiterlimit="10"
          strokeLinecap="round"
        />
        <path
          d="M12.8091 12.3633H8.51489V21.4538H12.8091V12.3633Z"
          stroke="currentColor"
          strokeMiterlimit="10"
          strokeLinecap="round"
        />
        <path
          d="M20.3239 1H16.0297V21.4536H20.3239V1Z"
          stroke="currentColor"
          strokeMiterlimit="10"
          strokeLinecap="round"
        />
      </svg>
    </SvgIcon>
  );
};

export { QuizIcon };
