import { SvgIcon, SvgIconProps } from "@mui/material";

interface BlockTextBoxIcon extends SvgIconProps {}

const BlockTextBoxIcon = ({ ...props }: BlockTextBoxIcon) => {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24" fill="none">
      <svg>
        <path
          d="M7.04168 7.78605H7.66077V17.0723H7.04168V18.001H9.51803V17.0723H8.89894V7.78605H9.51803V6.85742H7.04168V7.78605Z"
          fill="currentColor"
        />
        <path
          d="M5.80848 9.95275H6.74361V8.71458H4.57031V16.1436H6.75011V14.9054H5.80848V9.95275Z"
          fill="currentColor"
        />
        <path
          d="M9.82424 8.71458V9.95275H18.1884V14.9054H9.81774V16.1436H19.4266V8.71458H9.82424Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export { BlockTextBoxIcon };
