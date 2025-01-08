import * as React from "react";
import { useState, useEffect } from "react";
import { extendTheme, styled } from "@mui/material/styles";
import { auth } from "../auth/firebase-config/firebase";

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
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import PropTypes from "prop-types";
import { Avatar, Box, Button, Divider } from "@mui/material";
import { useActivePage } from "@toolpad/core/useActivePage";
import About from "./About";
import ListPlots from "./ListPlots";
import PlansPricing from "./PlansPricing";
import Profile from "./Profile";
import Wishlist from "./Wishlist";
import Settings from "./Settings";
import Support from "./Support";
import Home from "./Home";
import Search from "./Search";
import {
  AccountCircle,
  FeaturedPlayListRounded,
  Language,
  SupportAgent,
  Logout
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ManagePlans from "./AdminPages/ManagePlans";
import ListBuyers from "./AdminPages/ListBuyers";
import ListSellers from "./AdminPages/ListSellers";
import ListAllPlots from "./AdminPages/ListAllPlots";
import ViewDetails from "./ViewDetails";
import Popover from "@mui/material/Popover";
import PopupState, { bindTrigger, bindPopover } from "material-ui-popup-state";
import { fonts, colors } from "../ColorFont/color";
import { signOut } from "firebase/auth";
import "../assets/css/style.css";

const StyledButton = styled(Button)({
  display: "flex",
  justifyContent: "center",
  gap: "8px",
  backgroundImage: colors.button,
});

const StyledFavoriteIcon = styled(FavoriteIcon)({
  color: "#01AA4F",
});

const StyledPersonIcon = styled(PersonIcon)({
  color: "#01AA4F",
});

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
  const { t } = useTranslation();

  const [userDetails, setUserDetails] = useState(null);
  const [userDataMongoDb, setUserDataMongoDb] = useState(null);

  const adminEmail = "iampratik70@gmail.com"; //set up for admin email

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        //userdetails have Firebase data
        setUserDetails({
          username: user.displayName || "User",
          email: user.email || "N/A",
          phoneNumber: user.phoneNumber || "N/A",
          photoURL: user.photoURL,
        });
      } else {
        setUserDetails(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      window.location.reload();

      navigate("/home");
    } catch (error) {
      console.error("Error signing out:", error.message);
    }
  };

  if (!userDetails) {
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
            </IconButton>{" "}
          </div>
        </Tooltip>
        <TextField
          label={t("search")}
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
          <IconButton
            style={{ color: "#01AA4F" }}
            onClick={() => navigate("/")}
            title={t("changeLanguage")}
          >
            <Language fontSize="large" />
          </IconButton>
          <StyledFavoriteIcon fontSize="large" color="primary" />
          <StyledButton variant="contained">
            {t("upgrade")}
            <img src="crown.png" alt="logo" height={"20px"} width={"20px"} />
          </StyledButton>

          <StyledButton variant="contained" onClick={() => navigate("/signup")}>
            {t("login")}
          </StyledButton>
        </Stack>
      </Stack>
    );
  }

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
        label={t("search")}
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
        <IconButton
          style={{ color: "#01AA4F" }}
          onClick={() => navigate("/")}
          title={t("changeLanguage")}
        >
          <Language fontSize="large" />
        </IconButton>

        {/* admin dashboard */}

        {userDetails.email !== adminEmail && (
          <>
            <StyledFavoriteIcon fontSize="large" color="primary" />
            <StyledButton variant="contained">
              {t("upgrade")}
              <img src="crown.png" alt="logo" height={"20px"} width={"20px"} />
            </StyledButton>
          </>
        )}
        <PopupState variant="popover" popupId="demo-popup-popover">
          {(popupState) => (
            <div>
              <Avatar
                src={userDetails.photoURL}
                sx={{
                  width: 40,
                  height: 40,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                {...bindTrigger(popupState)}
              >
                {userDetails.username.charAt(0).toUpperCase()}
              </Avatar>
              <Popover
                {...bindPopover(popupState)}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "center",
                }}
                transformOrigin={{
                  vertical: "top",
                  horizontal: "center",
                }}
              >
                <Box sx={{ background: colors.background3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      padding: 4,
                    }}
                  >
                    <Avatar
                      src={userDetails.photoURL}
                      sx={{
                        width: 40,
                        height: 40,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom:1
                      }}
                    >
                      {userDetails.username.charAt(0).toUpperCase()}
                    </Avatar>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        color: colors.primary_dark,
                        fontWeight: 600,
                      }}
                    >
                      {userDetails.username}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: 12,
                        color:'gray'
                      }}
                    >
                      {userDetails.email}
                    </Typography>
                  </Box>
                  <Divider />

                  <Box sx={{ padding: 2 }}>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 2,
                        marginBottom: 2,
                      }}
                    >
                      <AccountCircle sx={{ color: "gray" }} />
                      <Typography
                        sx={{ fontFamily: fonts.poppins, color: "gray" }}
                      >
                        Profile
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 2,
                        marginBottom: 2,
                      }}
                    >
                      <SupportAgent sx={{ color: "gray" }} />
                      <Typography
                        sx={{ fontFamily: fonts.poppins, color: "gray" }}
                      >
                        Support
                      </Typography>
                    </Box>
                    <Divider />

                    <Box sx={{marginTop:2, marginBottom:2}}>
                      <StyledButton variant="contained">
                        {t("upgrade")}
                        <img
                          src="crown.png"
                          alt="logo"
                          height={"20px"}
                          width={"20px"}
                        />
                      </StyledButton>
                    </Box>
                    <Divider/>
                    
                    <Box sx={{display:'flex', flexDirection:'row', alignItems:'center', marginTop:2, gap:1}}>
                    <Logout sx={{color:'gray'}} />
                    <Button sx={{color:'gray'}}  onClick={handleSignOut}>
                      {t("signout")}
                    </Button>
                    </Box>
                  </Box>
                </Box>
              </Popover>
            </div>
          )}
        </PopupState>
      </Stack>
    </Stack>
  );
}

function SidebarFooter({ mini }) {
  const { t } = useTranslation();

  return (
    <Typography
      variant="caption"
      sx={{ m: 1, whiteSpace: "nowrap", overflow: "hidden" }}
    >
      {mini ? t("krushiSetu") : t("madeWithLove")}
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
  const { t } = useTranslation();

  const router = useDemoRouter("/home");
  const activePage = useActivePage();
  const [userDataMongoDb, setUserDataMongoDb] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  // if user is an admin
  useEffect(() => {
    auth.onAuthStateChanged((user) => {
      if (user && user.email === "iampratik70@gmail.com") {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }

      const identifier = user?.email || user?.phoneNumber;

      //Mongodb API Call for getting user details
      fetch(
        `http://localhost:5000/api/user-data/${encodeURIComponent(identifier)}`
      )
        .then((response) => {
          if (response.ok) {
            return response.json();
          } else {
            throw new Error("Failed to fetch user data.");
          }
        })
        .then((data) => {
          setUserDataMongoDb(data);
        })
        .catch((error) => console.error("Error:", error));
    });
  }, []);

  // navigation
  const NAVIGATION = [
    {
      segment: "dashboard",
      title: t("dashboard"),
      icon: <DashboardIcon />,
    },
    {
      segment: "search",
      title: t("search"),
      icon: <SearchIcon />,
    },
    {
      segment: "profile",
      title: t("profile"),
      icon: <PersonIcon />,
    },
    ...(isAdmin
      ? [
          {
            segment: "list-buyers",
            title: t("listBuyers"),
            icon: <FeaturedPlayListIcon />,
          },
          {
            segment: "list-sellers",
            title: t("listSellers"),
            icon: <FeaturedPlayListIcon />,
          },

          {
            segment: "list-all-plots",
            title: t("list-all-plots"),
            icon: <FeaturedPlayListRounded />,
          },

          {
            segment: "manage-plans",
            title: t("managePlans"),
            icon: <CardMembershipIcon />,
          },
        ]
      : [
          {
            segment: "list-property",
            title: t("list-plot"),
            icon: <FeaturedPlayListIcon />,
          },
          {
            segment: "plans-pricing",
            title: t("plans-pricing"),
            icon: <CardMembershipIcon />,
          },
          {
            segment: "wishlist",
            title: t("wishlist"),
            icon: <FavoriteIcon />,
          },

          {
            segment: "settings",
            title: t("settings"),
            icon: <SettingsIcon />,
          },
          {
            segment: "about",
            title: t("about"),
            icon: <InfoIcon />,
          },
          {
            segment: "support",
            title: t("support"),
            icon: <SupportAgentIcon />,
          },
        ]),
  ];

  const renderPageContent = () => {
    console.log("router:", router.pathname);
    switch (router.pathname) {
      case "/home":
        return <Home />;
      case "/search":
        return <Search />;
      case "/list-property":
        return <ListPlots userData={userDataMongoDb} />;
      case "/manage-plans":
        return isAdmin ? <ManagePlans /> : <Home />;
      case "/list-buyers":
        return isAdmin ? <ListBuyers /> : <Home />;
      case "/list-sellers":
        return isAdmin ? <ListSellers /> : <Home />;
      case "/list-all-plots":
        return isAdmin ? <ListAllPlots /> : <Home />;
      case "/signup":
      case "/plans-pricing":
        return <PlansPricing />;
      case "/profile":
        return <Profile userData={userDataMongoDb} />;
      case "/wishlist":
        return <Wishlist />;
      case "/settings":
        return <Settings />;
      case "/about":
        return <About />;
      case "/support":
        return <Support />;
      case "/viewDetails":
        return <ViewDetails />;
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
            {t("krushiSetu")}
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
