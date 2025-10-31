import { forwardRef, useCallback, useImperativeHandle, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, BoxProps, Stack } from "@mui/material";
import {
  Domain,
  Groups,
  Dashboard,
  Inventory,
  PermMedia,
} from "@mui/icons-material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

import { MenuLink } from "@models/MenuLink";
import { ROUTES } from "@contrains/RoutesPaths";
import { NavLink } from "@ui/atoms/NavLink";
import { SideBarProfile } from "@ui/atoms/SideBarProfile";

import Logo from "@assets/images/logo-keirus.svg";
import { ImageLogo, Container, Menu } from "./styles";
import { useToggle } from "@hooks/useToggle";

const menuNav: MenuLink[] = [
  {
    label: "Courses",
    to: ROUTES.COURSES.BASE,
    icon: Dashboard,
  },
  {
    label: "Companies",
    to: ROUTES.COMPANIES.BASE,
    icon: Domain,
  },
  {
    label: "Media gallery",
    to: ROUTES.MEDIA_GALLERY,
    icon: PermMedia,
  },
  {
    label: "Resources",
    to: ROUTES.RESOURCES,
    icon: Inventory,
  },
  {
    label: "Team members",
    to: ROUTES.TEAM_MEMBERS.BASE,
    icon: Groups,
  },
];

interface SidebarProps extends BoxProps {
  defaultOpen?: boolean;
}

export type SidebarRef = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: (value?: boolean) => () => void;
};

const Sidebar = forwardRef<SidebarRef, SidebarProps>(
  ({ sx, defaultOpen }: SidebarProps, ref) => {
    const { value: open, simpleToggle, toggle } = useToggle(true);
    const { value: showBar, toggle: toggleShowBar } = useToggle(defaultOpen);

    const navigate = useNavigate();
    useImperativeHandle(
      ref,
      () => ({
        isOpen: showBar,
        open: toggleShowBar(true),
        close: toggleShowBar(false),
        toggle: toggleShowBar,
      }),
      [showBar, toggleShowBar]
    );

    const navigateToPage = useCallback(
      ({ to }: Omit<MenuLink, "label" | "icon" | "open">) =>
        () => {
          navigate(to);
        },
      [navigate]
    );

    if (!showBar) return <></>;
    return (
      <Container open={open}>
        <Box sx={{ position: "relative" }}>
          <ImageLogo src={Logo} alt="logo" />
          <Menu onClick={simpleToggle}>
            {open ? (
              <CloseIcon
                sx={{
                  color: "#fff",
                  height: "2rem",
                  width: "2em",
                }}
              />
            ) : (
              <MenuIcon
                sx={{
                  color: "#fff",
                  height: "2rem",
                  width: "2em",
                }}
              />
            )}
          </Menu>
          <Stack
            direction="column"
            spacing={4}
            mt={6}
            sx={{
              display: "flex",
              alignItems: {
                xs: open ? "flex-start" : "center",
                md: "flex-start",
              },
            }}
          >
            {menuNav.map(({ to, label, icon }, index) => (
              <NavLink
                open={open}
                to={`/admin/${to}`}
                label={label}
                key={index}
                icon={icon}
              />
            ))}
          </Stack>
        </Box>
        <SideBarProfile
          menuOpened={open}
          onClick={navigateToPage({ to: "profile" })}
        />
      </Container>
    );
  }
);

export default Sidebar;
