import { SvgIcon, SvgIconProps } from "@mui/material";

interface MenuDashIcon extends SvgIconProps {}

const MenuDashIcon = ({ ...props }: MenuDashIcon) => {
  return (
    <SvgIcon {...props}>
      <rect width="16" height="3" fill="black" />
      <rect y="18" width="16" height="3" fill="black" />
      <rect y="9" width="12" height="3" fill="black" />
    </SvgIcon>
  );
};

export { MenuDashIcon };
