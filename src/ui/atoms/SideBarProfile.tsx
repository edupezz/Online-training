import useAuth from "@hooks/useAuth";
import { Avatar, Stack, Typography } from "@mui/material";

interface SideBarProfileProps {
  onClick: () => void;
  menuOpened: boolean;
}

const SideBarProfile = ({ onClick, menuOpened }: SideBarProfileProps) => {
  const { user } = useAuth();
  return (
    <Stack
      component={"button"}
      direction={"row"}
      spacing={2}
      sx={{
        bgcolor: "#0a1f5b",
        py: 1.5,
        px: { xs: menuOpened ? 2 : 1.5, md: 2},
        borderRadius: 100,
        cursor: "pointer",
        border: "none",
        ":focus": {
          outline: "none",
        },
      }}
      alignItems="center"
      onClick={onClick}
    >
      <Avatar src={user?.avatar} alt={user?.first_name} />
      <Typography
        color="#fff"
        fontWeight={500}
        display={{ xs: menuOpened ? "block" : "none", md: "block"}}
      >{`${user?.first_name} ${user?.last_name}`}</Typography>
    </Stack>
  );
};

export { SideBarProfile };
