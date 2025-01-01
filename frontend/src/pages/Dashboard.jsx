import * as React from "react";
import { extendTheme, styled } from "@mui/material/styles";
import DashboardIcon from "@mui/icons-material/Dashboard";
import FeaturedPlayListIcon from "@mui/icons-material/FeaturedPlayList";
import CardMembershipIcon from "@mui/icons-material/CardMembership";
import PersonIcon from "@mui/icons-material/Person";
import FavoriteIcon from "@mui/icons-material/Favorite";
import SettingsIcon from "@mui/icons-material/Settings";
import InfoIcon from "@mui/icons-material/Info";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import { AppProvider } from "@toolpad/core/AppProvider";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { PageContainer } from "@toolpad/core/PageContainer";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import PropTypes from "prop-types";
import { Button } from "@mui/material";
import { useActivePage } from "@toolpad/core/useActivePage";
import About from "./About";
import ListProperty from "./ListProperty";
import PlansPricing from "./PlansPricing";
import Profile from "./Profile";
import Wishlist from "./Wishlist";
import Settings from "./Settings";
import Support from "./Support";
import Home from "./Home";
import Search from "./Search";
import { WindowSharp } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const StyledButton = styled(Button)({
  display: "flex",
  justifyContent: "center",
  gap: "8px",
  background: "#01AA4F",
});

const StyledFavoriteIcon = styled(FavoriteIcon)({
  color: "#01AA4F",
});

const StyledPersonIcon = styled(PersonIcon)({
  color: "#01AA4F",
});

const NAVIGATION = [
  {
    segment: "dashboard",
    title: "Dashboard",
    icon: <DashboardIcon />,
  },
  {
    segment: "search",
    title: "Search",
    icon: <SearchIcon />,
  },
  {
    segment: "list-property",
    title: "List Property",
    icon: <FeaturedPlayListIcon />,
  },
  {
    segment: "plans-pricing",
    title: "Plans & Pricing",
    icon: <CardMembershipIcon />,
  },
  {
    segment: "profile",
    title: "Profile",
    icon: <PersonIcon />,
  },
  {
    segment: "wishlist",
    title: "Wishlist",
    icon: <FavoriteIcon />,
  },
  {
    segment: "settings",
    title: "Settings",
    icon: <SettingsIcon />,
  },
  {
    segment: "about",
    title: "About",
    icon: <InfoIcon />,
  },
  {
    segment: "support",
    title: "Support",
    icon: <SupportAgentIcon />,
  },
];

function useDemoRouter(initialPath) {
  const [pathname, setPathname] = React.useState(initialPath);

  const router = React.useMemo(() => {
    return {
      pathname,
      searchParams: new URLSearchParams(),
      navigate: (path) => setPathname(String(path)),
    };
  }, [pathname]);

  return router;
}

function ToolbarActionsSearch() {
  const navigate = useNavigate();

  return (
    <Stack direction="row" alignItems="center" spacing={2}>
      <Tooltip title="Search" enterDelay={1000}>
        <div>
          <IconButton
            type="button"
            aria-label="search"
            sx={{
              display: { xs: "inline", md: "none" },
            }}
          >
            <SearchIcon />
          </IconButton>
        </div>
      </Tooltip>
      <TextField
        label="Search"
        variant="outlined"
        size="small"
        color="#01AA4F"
        slotProps={{
          input: {
            endAdornment: (
              <IconButton type="button" aria-label="search" size="small">
                <SearchIcon />
              </IconButton>
            ),
            sx: { pr: 0.5, width: "500px" },
          },
        }}
        sx={{
          display: { xs: "none", md: "inline-block", width: "68ch" },
          mr: 1,
        }}
      />
      <Stack direction="row" alignItems="center" spacing={2}>
        <StyledButton variant="contained" onClick={() => navigate("/signup")}>
          Log In
        </StyledButton>
        <StyledButton variant="contained">
          Upgrade
          <img src="crown.png" alt="logo" height={"20px"} width={"20px"} />
        </StyledButton>
        <StyledFavoriteIcon fontSize="large" color="primary" />
        <StyledPersonIcon
          fontSize="large"
          color="primary"
          onClick={() => navigate("/profile")}
        />
      </Stack>
    </Stack>
  );
}

function SidebarFooter({ mini }) {
  return (
    <Typography
      variant="caption"
      sx={{ m: 1, whiteSpace: "nowrap", overflow: "hidden" }}
    >
      {mini
        ? "© Krushi Setu"
        : `© ${new Date().getFullYear()} Made with love by Krushi Setu`}
    </Typography>
  );
}
SidebarFooter.propTypes = {
  mini: PropTypes.bool.isRequired,
};

const demoTheme = extendTheme({
  colorSchemes: { light: true, dark: true },
  colorSchemeSelector: "class",
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 600,
      lg: 1200,
      xl: 1536,
    },
  },
});

const Dashboard = (props) => {
  const { window } = props;

  const router = useDemoRouter("/home");

  const activePage = useActivePage();

  const renderPageContent = () => {
    console.log("router:", router.pathname);
    switch (router.pathname) {
      case "/home":
        return <Home />;
      case "/search":
        return <Search />;
      case "/list-property":
        return <ListProperty />;
      case "/plans-pricing":
        return <PlansPricing />;
      case "/profile":
        return <Profile />;
      case "/wishlist":
        return <Wishlist />;
      case "/settings":
        return <Settings />;
      case "/about":
        return <About />;
      case "/support":
        return <Support />;
      default:
        return <Home />;
    }
  };
  return (
    <AppProvider
      navigation={NAVIGATION}
      router={router}
      theme={demoTheme}
      branding={{
        logo: (
          <img
            src="pomegranate.png"
            alt="logo"
            width={"40px"}
            height={"80px"}
          />
        ),
        title: (
          <Typography fontSize={"20px"} fontWeight={750} color="#01AA4F">
            KrushiSetu
          </Typography>
        ),
      }}
    >
      <DashboardLayout
        slots={{
          toolbarActions: ToolbarActionsSearch,
          sidebarFooter: SidebarFooter,
        }}
      >
        {renderPageContent()}
      </DashboardLayout>
    </AppProvider>
  );
};

export default Dashboard;
