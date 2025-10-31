import { useCallback, useEffect, useRef } from "react";
import { Box, Stack } from "@mui/material";
import Sidebar, { SidebarRef } from "../organisms/sidebar";
import { useLocation, useOutlet } from "react-router-dom";
import { LayoutContextProvider } from "@context/LayoutContext";
import { RouterProtector } from "@routes/router-protector";

const BasePages = () => {
  const outlet = useOutlet();
  const sidebarRef = useRef<SidebarRef | null>(null);
  const { pathname } = useLocation();

  const toggle = useCallback(
    (value?: boolean) =>
      sidebarRef.current ? sidebarRef.current.toggle(value) : () => {},
    []
  );
  const wrapperRef = useRef<HTMLDivElement>(null);
  const hiddePaddingBotton =
    pathname.split("courses").filter((path) => path.trim() != "").length > 1;
  useEffect(() => {
    if (wrapperRef.current) wrapperRef.current.scrollTo(0, 0);
    setTimeout(() => {}, 500);
  }, [pathname]);

  return (
    <RouterProtector>
      <LayoutContextProvider
        toogleLayoutVisibilite={toggle}
        wrapper={wrapperRef}
      >
        <Box display="flex" maxHeight={"100vh"} overflow={"hidden"}>
          <Sidebar ref={sidebarRef} defaultOpen={true} />
          <Stack
            direction={"column"}
            width={"100%"}
            pb={hiddePaddingBotton ? 0 : 8}
            bgcolor="#F6F6F9"
            justifyItems="center"
            ref={wrapperRef}
            maxHeight={"100vh"}
            minHeight={"100%"}
            sx={{ overflowX: "hidden" }}
          >
            {outlet}
          </Stack>
        </Box>
      </LayoutContextProvider>
    </RouterProtector>
  );
};

export { BasePages };
