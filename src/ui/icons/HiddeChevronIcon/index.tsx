import { SvgIcon, SvgIconProps } from "@mui/material";

interface HiddeChevronIcon extends SvgIconProps {}

const HiddeChevronIcon = ({ ...rest }: HiddeChevronIcon) => {
  return (
    <SvgIcon {...rest}>
      <svg
        width="20"
        height="19"
        viewBox="0 0 20 19"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 1.92375L9.98125 0L1.12195e-07 9.5L9.98125 19L12 17.0763L4.04375 9.5L12 1.92375Z" />
        <path d="M20 1.92375L17.9813 0L8 9.5L17.9813 19L20 17.0763L12.0437 9.5L20 1.92375Z" />
      </svg>
    </SvgIcon>
  );
};

export { HiddeChevronIcon };
