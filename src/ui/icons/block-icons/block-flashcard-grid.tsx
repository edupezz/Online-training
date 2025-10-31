import { SvgIcon, SvgIconProps } from "@mui/material";

interface BlockFlashcardGridIcon extends SvgIconProps {}

const BlockFlashcardGridIcon = ({ ...props }: BlockFlashcardGridIcon) => {
  return (
    <SvgIcon {...props}>
      <svg viewBox="0 0 21 21" fill="none">
        <path
          d="M3.05882 7.5H6.23529C6.54392 7.5 6.79412 7.75019 6.79412 8.05882V13.3529C6.79412 13.6616 6.54392 13.9118 6.23529 13.9118H3.05882C2.75019 13.9118 2.5 13.6616 2.5 13.3529V8.05882C2.5 7.75019 2.75019 7.5 3.05882 7.5ZM9.41177 7.5H12.5882C12.8969 7.5 13.1471 7.75019 13.1471 8.05882V13.3529C13.1471 13.6616 12.8969 13.9118 12.5882 13.9118H9.41177C9.10314 13.9118 8.85294 13.6616 8.85294 13.3529V8.05882C8.85294 7.75019 9.10314 7.5 9.41177 7.5ZM15.7647 7.5H18.9412C19.2498 7.5 19.5 7.75019 19.5 8.05882V13.3529C19.5 13.6616 19.2498 13.9118 18.9412 13.9118H15.7647C15.4561 13.9118 15.2059 13.6616 15.2059 13.3529V8.05882C15.2059 7.75019 15.4561 7.5 15.7647 7.5Z"
          stroke="currentColor"
          fill="none"
        />
      </svg>
    </SvgIcon>
  );
};

export { BlockFlashcardGridIcon };
