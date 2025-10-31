import { SvgIconComponent } from "@mui/icons-material";
import { forwardRef } from "react";
import { NavLinkProps as BaseNavLinkProps } from "react-router-dom";
import { Link } from "./styles";
interface NavLinkProps extends BaseNavLinkProps {
  label: string;
  icon: SvgIconComponent;
  open: boolean;
}
export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ label, icon: Icon, open, ...props }, ref) => (
    <Link ref={ref} {...props} open={open}>
      <Icon sx={{ fontSize: "1rem" }} />
      <span>{label}</span>
      <svg
        width="8"
        height="11"
        viewBox="0 0 8 11"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0.499999 9.23828L1.69863 10.1875L7.625 5.5L1.69863 0.812501L0.5 1.76172L5.22402 5.5L0.499999 9.23828Z"
          fill="currentColor"
        />
      </svg>
    </Link>
  )
);
