import * as React from "react";
import { useState, useEffect } from "react";
import { extendTheme, styled } from "@mui/material/styles";
import { auth } from "../auth/firebase-config/firebase";

import PersonIcon from "@mui/icons-material/Person";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { AppProvider } from "@toolpad/core/AppProvider";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import PropTypes from "prop-types";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import {
  Avatar,
  Badge,
  Box,
  Button,
  Dialog,
  DialogContent,
  Divider,
  Menu,
} from "@mui/material";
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
  FeaturedPlayListRounded,
  Logout,
  Moving,
  AccountCircle,
  SupportAgent,
  GTranslate,
  GavelRounded,
  ShieldRounded,
  QuizRounded,
  SupportAgentRounded,
  InfoRounded,
  SettingsRounded,
  ShoppingBagRounded,
  PageviewRounded,
  FavoriteRounded,
  CardMembershipRounded,
  DashboardRounded,
  CropRounded,
  StorefrontRounded,
  LocalMallRounded,
  PersonRounded,
  SearchRounded,
  Contacts,
  AccessTime,
  Close,
} from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ManagePlans from "./AdminPages/ManagePlans";
import ListBuyers from "./AdminPages/ListBuyers";
import ListSellers from "./AdminPages/ListSellers";
import Popover from "@mui/material/Popover";
import PopupState, { bindTrigger, bindPopover } from "material-ui-popup-state";
import { fonts, colors, size } from "../ColorFont/color";
import { signOut } from "firebase/auth";
import "../assets/css/style.css";
import { dark } from "@mui/material/styles/createPalette";
import { changeLanguage } from "i18next";
import ViewedPlots from "./ViewedPlots";
import PurchasedPlans from "./PurchasedPlans";
import ManageCropCategory from "./AdminPages/ManageCropCategory";
import { admin, url } from "../ConstUrl/Url";
import PurchasedPlansSeller from "./PurchasedPlansSeller";
import SignUp from "../auth/SignUp";
import LanguageSelector from "../language/LanguageSelector";
import FreePlans from "./AdminPages/FreePlans";
import ManageDashboard from "./AdminPages/ManageDashboard";
import SearchBar from "./SearchBar";
import TermsAndCondition from "./TermsAndCondition";
import PrivacyPolicy from "./PrivacyPolicy";
import FAQs from "./FAQs";
import { color } from "framer-motion";
import { Clock, Hourglass } from "lucide-react";
import { fontThemes } from "../ColorFont/fontTheme";
import { themes } from "../ColorFont/themes";

const StyledButton = styled(Button)({
  display: "flex",
  justifyContent: "center",
  gap: "8px",
  backgroundImage: colors.button,
  borderRadius: 2,
});

const StyledFavoriteIcon = styled(FavoriteIcon)({
  color: colors.button,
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

function ToolbarActionsSearch({
  onLogoClick,
  onSearchInputClick,
  keyword,
  setKeyword,
  isAutoFocusSearchOn,
  onUpgradePlansClick,
  onWishlistClick,
  userProfilePage,
  userSupporPage,
  userData,
  onContactClick,
  onHoursClick,
  onFindNowClick,
}) {
  const inputRef = React.useRef(null);
  const searchInputRef = React.useRef(inputRef);

  const navigate = useNavigate();
  const { t } = useTranslation();
  const [userDetails, setUserDetails] = useState(null);
  const [userDataMongoDb, setUserDataMongoDb] = useState(null);
  const [showFavBtn, setShowFavBtn] = useState(false);
  const [open, setOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [totalPlots, setTotalPlots] = useState(null);
  const [role, setRole] = useState(null);
  const adminEmail = `${admin}`; //set up for admin email
  const [wishlistCount, setWishlistCount] = useState(0);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [anchorEl, setAnchorEl] = React.useState(null); // State to manage dropdown anchor

  const placeholders = ["new plots", "what you need...", "something new ?"];

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prevIndex) => (prevIndex + 1) % placeholders.length);
    }, 1000); // Change placeholder every 3 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (userDataMongoDb) {
      setWishlistCount(userDataMongoDb.wishlist.length);
    }
  }, [userDataMongoDb]);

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
        const identifier = user?.email || user?.phoneNumber;

        fetch(`${url}/api/user-data/${encodeURIComponent(identifier)}`)
          .then((response) => {
            if (response.ok) {
              return response.json();
            } else {
              throw new Error("Failed to fetch user data.");
            }
          })
          .then((data) => {
            setUserDataMongoDb(data);
            const role = data?.role;
            setRole(role);
            console.log("role:", role);
            if (role == "Buyer") {
              setShowFavBtn(true);
            } else if (role == "Seller") {
              setShowFavBtn(false);
            }
          })
          .catch((error) => console.error("Error:", error));
      } else {
        setUserDetails(null);
      }
    });
    fetchcount();

    return () => unsubscribe();
  }, []);

  const fetchcount = async () => {
    if (!userDetails) {
      console.log("login");
    } else {
      try {
        const response = await fetch(
          `${url}/api/wishlist/count/${userDetails?.email}`
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setTotalPlots(data?.wishlistCount);
      } catch (error) {
        console.error("Error fetching wishlist count:", error);
      }
    }
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleOpenLanguage = (event) => {
    setIsOpen(true);
    setAnchorEl(event.currentTarget);
  };

  const handleCloseLanguage = () => {
    setIsOpen(false);
    setAnchorEl(null);
  };

  const handleClose = () => {
    setOpen(false);
  };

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
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-start",
          }}
        >
          <TextField
            // label={t("search")}
            variant="outlined"
            size="small"
            color="success" // Using the MUI 'success' color variant, or you can manually set it to #01AA4F
            value={keyword}
            onClick={() => {
              onSearchInputClick();
            }}
            autoFocus={isAutoFocusSearchOn}
            onChange={(e) => {
              onSearchInputClick();
              setKeyword(e.target.value);
            }}
            inputRef={inputRef}
            placeholder="Search here..." // Placeholder text for the search bar
            slotProps={{
              input: {
                endAdornment: (
                  <IconButton type="button" aria-label="search" size="small">
                    <SearchIcon sx={{ color: colors.primary_dark }} />{" "}
                    {/* Color of the search icon */}
                  </IconButton>
                ),
                sx: {
                  pr: 0.5,
                  width: "700px",
                  borderRadius: 2, // Adding a rounded border radius
                  transition: "all 0.3s ease-in-out", // Smooth transition effect on focus
                  "&:focus": {
                    borderColor: colors.primary_dark, // Focus border color
                    boxShadow: "0 0 0 2px rgba(1, 170, 79, 0.3)", // Adding subtle glow on focus
                  },
                },
              },
            }}
            sx={{
              display: { xs: "none", md: "inline-block" },
              mr: 1,
              borderRadius: "30px", // Applying same border radius to the textfield container
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: colors.primary_dark, // Border color when not focused
                },
                "&:hover fieldset": {
                  borderColor: colors.primary_dark, // Hover effect
                },
              },
            }}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Divider orientation="vertical" flexItem />
          <Box>
            <Tooltip title="Language Selector">
              <GTranslate
                onClick={handleOpenLanguage}
                style={{ color: colors.primary_dark, cursor: "pointer" }}
              />
            </Tooltip>

            {/* Dropdown Menu */}
            <Menu
              anchorEl={anchorEl} // Anchor to the GTranslate icon
              open={Boolean(anchorEl)} // Open when anchorEl is set
              onClose={handleCloseLanguage} // Close when clicking outside
              PaperProps={{
                sx: {
                  width: "200px", // Set a fixed width for the dropdown
                  maxHeight: "400px", // Limit height to prevent overflow
                  overflow: "auto", // Enable scrolling if content overflows
                  borderRadius: 2, // Rounded corners
                  boxShadow: "0px 4px 40px rgba(0, 0, 0, 0.1)", // Add a subtle shadow
                  border: "1px solid rgb(223, 222, 222)", // Smooth border color
                },
              }}
              anchorOrigin={{
                vertical: "bottom", // Position below the icon
                horizontal: "right", // Align with the right edge of the icon
              }}
              transformOrigin={{
                vertical: "top", // Align the top of the dropdown with the bottom of the icon
                horizontal: "left", // Align with the right edge of the icon
              }}
            >
              <DialogContent>
                <LanguageSelector />
              </DialogContent>
            </Menu>
          </Box>
          {userData?.role == "Buyer" && (
            <>
              <Divider orientation="vertical" flexItem />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Tooltip title="Wishlist">
                  <Badge
                    badgeContent={userDataMongoDb?.wishlist?.length}
                    sx={{
                      "& .MuiBadge-badge": {
                        fontSize: "10px", // Adjust font size
                        height: "16px", // Reduce height
                        minWidth: "16px", // Reduce width
                        padding: "0 4px", // Adjust padding for a better fit
                        background: "#C91A1A",
                        color: "white",
                      },
                    }}
                  >
                    <FavoriteIcon
                      sx={{ color: colors.primary_dark, cursor: "pointer" }}
                      onClick={() => {
                        onWishlistClick();
                      }}
                    />
                  </Badge>
                </Tooltip>
              </Box>
            </>
          )}
          <Divider orientation="vertical" flexItem />

          <Box>
            <Tooltip title="Plans">
              <Button
                onClick={() => {
                  onUpgradePlansClick();
                }}
                variant="contained"
                sx={{
                  backgroundImage: colors.button,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1, // Ensures spacing between text and image
                  fontFamily: fonts.poppins,
                  borderRadius: 2,
                  padding: "6px 12px",
                  fontSize: size.text,
                  textTransform: "none",
                }}
              >
                {t("upgrade")}
                <img
                  src="crown.png"
                  alt="logo"
                  height={"20px"}
                  width={"20px"}
                />
              </Button>
            </Tooltip>
            <Divider orientation="vertical" flexItem />
          </Box>

          <Box>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: size.formLabel,
                cursor: "pointer",
              }}
              onClick={handleOpen}
            >
              {t("login")}
            </Typography>

            <Dialog
              open={open}
              onClose={handleClose}
              fullWidth
              maxWidth={false}
              PaperProps={{
                sx: {
                  width: { xs: "90%", sm: "70%", md: "50%" }, // Responsive width
                  maxWidth: "600px", // Limits width on larger screens
                  height: "auto", // Auto height adjustment
                  maxHeight: "90vh", // Prevent overflow on tall screens
                  margin: "auto",
                  overflow: "auto", // Enables scroll if content overflows
                  borderRadius: 5,
                  position: "relative", // Needed for absolute positioning of the close button
                },
              }}
            >
              {/* Close Icon Button */}
              <IconButton
                aria-label="close"
                onClick={handleClose} // Close the dialog on click
                sx={{
                  position: "absolute", // Position the button absolutely
                  right: 10, // Distance from the right edge
                  top: 10, // Distance from the top edge
                  zIndex: 1, // Ensure it's above other content
                  color: "gray", // Customize the icon color
                  "&:hover": {
                    backgroundColor: "rgba(0, 0, 0, 0.04)", // Hover effect
                  },
                }}
              >
                <Close />
              </IconButton>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: 5,
                }}
              >
                <img src="KrushiSetu.png" alt="logo" style={{ width: 200 }} />
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontWeight: 600,
                    fontSize: 30,
                    color: colors.primary_dark,
                  }}
                >
                  Welcome to KrushiSetu
                </Typography>
                <Typography
                  sx={{ fontFamily: fonts.poppins, fontSize: size.subtitle }}
                >
                  Bridge Between Farmers and Exporter
                </Typography>
              </Box>

              <DialogContent sx={{ overflowY: "auto", maxHeight: "70vh" }}>
                <SignUp /> {/* Render Signup inside popup */}
              </DialogContent>
            </Dialog>
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 1,
      }}
    >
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

      {userDataMongoDb?.role === "Buyer" && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            padding: "6px 12px",
            borderRadius: 2,
            backgroundColor: "#ffffff",
            border: `1px solid ${colors.primary_dark}`,
          }}
        >
          <Contacts sx={{ color: colors.primary_dark, fontSize: 20 }} />
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.label,
              color: "#333",
              fontWeight: 500,
            }}
            onClick={() => {
              onContactClick();
            }}
          >
            No.of Contacts:
          </Typography>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.label,
              fontWeight: "bold",
              color: colors.primary_dark,
              cursor: "pointer",
            }}
          >
            {userDataMongoDb?.noOfContacts || 0}
          </Typography>
        </Box>
      )}
      {userDataMongoDb?.role === "Seller" && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            padding: "6px 12px",
            borderRadius: 2,
            backgroundColor: "#ffffff",
            border: `1px solid ${colors.primary_dark}`,
          }}
        >
          <AccessTime sx={{ color: colors.primary_dark, fontSize: 20 }} />
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.label,
              color: "black",
              cursor: "pointer",
            }}
            onClick={() => {
              onHoursClick();
            }}
          >
            No.of Hours:
          </Typography>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.label,
              fontWeight: "bold",
              color: colors.primary_dark,
            }}
          >
            {userDataMongoDb?.sponseredHours || 0}
          </Typography>
        </Box>
      )}

      <TextField
        // label={t("search")}
        variant="outlined"
        size="small"
        color="success" // Using the MUI 'success' color variant, or you can manually set it to #01AA4F
        value={keyword}
        onClick={() => {
          onSearchInputClick();
        }}
        autoFocus={isAutoFocusSearchOn}
        onChange={(e) => {
          onSearchInputClick();
          setKeyword(e.target.value);
        }}
        inputRef={inputRef}
        placeholder={`Search for ${placeholders[placeholderIndex]}`} // Dynamic placeholder
        slotProps={{
          input: {
            endAdornment: (
              <IconButton type="button" aria-label="search" size="small">
                <SearchIcon sx={{ color: colors.primary_dark }} />{" "}
                {/* Color of the search icon */}
              </IconButton>
            ),
            sx: {
              // pr: 0.5,
              width: "500px",
              borderRadius: 2,
              transition: "all 0.3s ease-in-out",
              "&:focus": {
                borderColor: colors.primary_dark,
                boxShadow: "0 0 0 2px rgba(1, 170, 79, 0.3)",
              },
              "&::placeholder": {
                color: colors.primary_dark,
                opacity: 1,
                transition: "opacity 0.5s ease-in-out",
              },
            },
          },
        }}
        sx={{
          display: { xs: "none", md: "inline-block" },
          mr: 1,
          borderRadius: "30px", // Applying same border radius to the textfield container
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: colors.primary_dark, // Border color when not focused
            },
            "&:hover fieldset": {
              borderColor: colors.primary_dark, // Hover effect
            },
          },
        }}
      />

      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <Box>
          <Tooltip title="Language Selector">
            <GTranslate
              onClick={handleOpenLanguage}
              style={{ color: colors.primary_dark, cursor: "pointer" }}
            />
          </Tooltip>

          {/* Dropdown Menu */}
          <Menu
            anchorEl={anchorEl} // Anchor to the GTranslate icon
            open={Boolean(anchorEl)} // Open when anchorEl is set
            onClose={handleCloseLanguage} // Close when clicking outside
            PaperProps={{
              sx: {
                width: "200px", // Set a fixed width for the dropdown
                maxHeight: "400px", // Limit height to prevent overflow
                overflow: "auto", // Enable scrolling if content overflows
                borderRadius: 2, // Rounded corners
                boxShadow: "0px 4px 40px rgba(0, 0, 0, 0.1)", // Add a subtle shadow
                border: "1px solid rgb(223, 222, 222)", // Smooth border color
              },
            }}
            anchorOrigin={{
              vertical: "bottom", // Position below the icon
              horizontal: "right", // Align with the right edge of the icon
            }}
            transformOrigin={{
              vertical: "top", // Align the top of the dropdown with the bottom of the icon
              horizontal: "right", // Align with the right edge of the icon
            }}
          >
            <DialogContent>
              <LanguageSelector />
            </DialogContent>
          </Menu>
        </Box>
        {/* <Divider orientation="vertical" flexItem /> */}
        {/* admin dashboard */}

        {userDetails.email !== adminEmail && (
          <>
            {/* <Divider orientation="vertical" flexItem /> */}

            {showFavBtn && (
              <>
                <Divider orientation="vertical" flexItem />

                <Box>
                  <Tooltip title="Wishlist">
                    <Badge
                      badgeContent={userDataMongoDb?.wishlist?.length}
                      sx={{
                        "& .MuiBadge-badge": {
                          fontSize: "10px", // Adjust font size
                          height: "16px", // Reduce height
                          minWidth: "16px", // Reduce width
                          padding: "0 4px", // Adjust padding for a better fit
                          background: "#C91A1A",
                          color: "white",
                        },
                      }}
                    >
                      <FavoriteIcon
                        sx={{ color: colors.primary_dark, cursor: "pointer" }}
                        onClick={() => {
                          onWishlistClick();
                        }}
                      />
                    </Badge>
                  </Tooltip>
                </Box>
              </>
            )}
            <Divider orientation="vertical" flexItem />

            <Tooltip title="Plans">
              <Button
                variant="contained"
                sx={{
                  backgroundImage: colors.button,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1, // Ensures spacing between text and image
                  fontFamily: fonts.poppins,
                  borderRadius: 2,
                  padding: "6px 12px",
                  fontSize: size.text,
                  textTransform: "none", // Optional: Prevents uppercase text in MUI Button
                }}
                onClick={onUpgradePlansClick}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 0.5, // Space between text and image
                  }}
                >
                  {t("upgrade")}
                  <img src="crown.png" alt="logo" height="20px" width="20px" />
                </Box>
              </Button>
            </Tooltip>
            <Divider orientation="vertical" flexItem />
          </>
        )}

        {userDetails && (
          <PopupState variant="popover" popupId="demo-popup-popover">
            {(popupState) => (
              <>
                <Tooltip title="Profile">
                  <Avatar
                    src={userDetails.photoURL}
                    sx={{
                      width: 40,
                      height: 40,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                    {...bindTrigger(popupState)}
                  >
                    {userDetails.username.charAt(0).toUpperCase()}
                  </Avatar>
                </Tooltip>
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
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      padding: 3,
                      background: colors.background3,
                    }}
                  >
                    <Avatar
                      src={userDetails?.photoURL}
                      sx={{
                        width: 40,
                        height: 40,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 1,
                      }}
                    >
                      {userDetails?.username.charAt(0).toUpperCase()}
                    </Avatar>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        color: colors.primary_dark,
                        fontWeight: 600,
                      }}
                    >
                      {userDetails?.username}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: 13,
                        color: colors.primary_dark,
                      }}
                    >
                      {userDetails?.email}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.formLabel,
                        color: colors.primary_dark,
                      }}
                    >
                      {userData?.role}
                    </Typography>
                  </Box>
                  <Divider />

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-start",
                      padding: 3,
                      gap: 2.5,
                      background: colors.background3,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <AccountCircle sx={{ color: colors.primary_dark }} />
                      <Typography
                        sx={{
                          fontFamily: fonts.poppins,
                          color: colors.primary_dark,
                          "&:hover": { cursor: "pointer" },
                        }}
                        onClick={() => {
                          userProfilePage();
                        }}
                      >
                        Profile
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <SupportAgent sx={{ color: colors.primary_dark }} />
                      <Typography
                        sx={{
                          fontFamily: fonts.poppins,
                          color: colors.primary_dark,
                          "&:hover": { cursor: "pointer" },
                        }}
                        onClick={() => {
                          userSupporPage();
                        }}
                      >
                        Support
                      </Typography>
                    </Box>
                  </Box>
                  <Divider />
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-start",
                      background: colors.background3,
                      paddingLeft: 3,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                      }}
                    >
                      <Moving sx={{ color: colors.primary_dark }} />
                      <Button
                        sx={{
                          color: colors.primary_dark,
                          fontFamily: fonts.poppins,
                          fontSize: 16,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 1, // Ensures spacing between text and image
                          "&:hover": { cursor: "pointer" },
                          textTransform: "none", // Prevents uppercase transformation
                        }}
                        onClick={onUpgradePlansClick}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 0.5, // Controls spacing between text and image
                            paddingTop: 1,
                            paddingBottom: 1,
                          }}
                        >
                          {t("upgrade")}
                          <img
                            src="crown.png"
                            alt="logo"
                            height="20px"
                            width="20px"
                          />
                        </Box>
                      </Button>
                    </Box>
                  </Box>
                  <Divider />

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-start",
                      background: colors.background3,
                      paddingLeft: 2,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "flex-start",
                        alignItems: "center",
                        padding: 1,
                      }}
                    >
                      <Logout sx={{ color: colors.primary_dark }} />
                      <Button
                        onClick={handleSignOut}
                        sx={{
                          color: colors.primary_dark,
                          fontFamily: fonts.poppins,
                          fontSize: 16,
                        }}
                      >
                        {t("signout")}
                      </Button>
                    </Box>
                  </Box>
                </Popover>
              </>
            )}
          </PopupState>
        )}

        {!userDetails && (
          <Button
            variant="contained"
            sx={{ backgroundImage: colors.button, fontFamily: fonts.poppins }}
            // onClick={() => navigate("/signup")}
          >
            {t("login")}
          </Button>
        )}
      </Stack>
    </Box>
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
const StyledDashboard = styled("div")({
  ".MuiPaper-root.MuiPaper-elevation.MuiPaper-elevation0.MuiDrawer-paper.MuiDrawer-paperAnchorLeft.MuiDrawer-paperAnchorDockedLeft":
    {
      maxWidth: "20% !important",
    },
  ".MuiDrawer-root.MuiDrawer-docked.css-1y8nxit-MuiDrawer-docked": {
    maxWidth: "20%",
  },
  ".MuiListItemIcon-root.css-1fx5hi-MuiListItemIcon-root svg": {
    color: "rgb(58, 58, 58)",
  },
  ".Mui-selected": {
    color: "var(--primary-dark-color) !important",
  },
  ".MuiPaginationItem-page.Mui-selected": {
    color: "white!important",
  },
  ".Mui-selected .MuiSvgIcon-root": {
    color: "#ffffff !important",
  },
  ".Mui-selected .MuiTypography-root": {
    color: "white !important",
  },
  ".MuiListItemButton-gutters .MuiTypography-root": {
    fontFamily: "var(--primary-font) !important",
    fontWeight: 600,
  },
  ".css-oc2eyy-MuiPaper-root-MuiDrawer-paper": {
    background: "linear-gradient(to right, #fffdd065, #fffdd065) !important",
  },
  ".css-gr4hu4-MuiPaper-root-MuiAppBar-root": {
    background: "linear-gradient(to right, #fffdd065, #fffdd065) !important",
  },
  ".css-oc2eyy-MuiPaper-root-MuiDrawer-paper": {
    border: "0px !important",
  },
  ".css-gr4hu4-MuiPaper-root-MuiAppBar-root": {
    border: "0px !important",
  },
  ".css-1093g50-MuiListItem-root": {
    marginBottom: "4px !important",
  },
  ".css-u6ogs3-MuiInputBase-root-MuiOutlinedInput-root": {
    paddingRight: "0px !important",
  },
});

const Dashboard = (props) => {
  const searchInputRef = React.useRef(null);
  const { window } = props;
  const { t } = useTranslation();
  const location = useLocation();

  const router = useDemoRouter("/home");
  const activePage = useActivePage();
  const [userDataMongoDb, setUserDataMongoDb] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [isAutoFocusSearchOn, setIsAutoFocusSearchOn] = useState(false);
  const [isSeller, setIsSeller] = useState(false);
  const [isBuyer, setIsBuyer] = useState(false);
  // Define a function to update the router's pathname to "/search"
  const [searchInputFocused, setSearchInputFocused] = useState(false);
  const [role, setRole] = useState(null);
  const [purchasedPlots, setPurchasedPlots] = useState(null);
  const [isUserID, setIsUserID] = useState(null);

  const FetchPurchasedPlots = async () => {
    const response = await fetch(
      `${url}/api/purchasedPlots/${userDataMongoDb?._id}`
    );
    const data = await response.json();
    setPurchasedPlots(data.purchasedPlots);
  };

  const focusSearchInput = React.useCallback(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchInputRef]);

  useEffect(() => {
    if (location.state && location.state.focusSearch) {
      focusSearchInput();
    }
    FetchPurchasedPlots();
  }, [location.state, focusSearchInput]);

  useEffect(() => {
    if (router.pathname !== "/") {
      router.navigate("/dashboard");
    }
  }, []);

  const handleSearchInputClick = () => {
    if (router.pathname !== "/search") {
      router.navigate("/search");
    }
  };
  const handleSearchInputClickHome = () => {
    if (router.pathname !== "/search") {
      router.navigate("/search");
    }
  };
  // for upgrade plans page router /plans-pricing
  const handleUpgradePlans = () => {
    router.navigate("/plans-pricing");
  };
  const handleWishlistPage = () => {
    router.navigate("/wishlist/:userId");
  };
  const handleContactClick = () => {
    router.navigate("/buyed-plans");
  };
  const handleHoursClick = () => {
    router.navigate("/buyed-plans-seller");
  };
  const handleUserProfilePage = () => {
    router.navigate("/profile");
  };
  const handleListPlotPage = () => {
    router.navigate("/list-property");
  };
  const handleUserSupporPage = () => {
    router.navigate("/support");
  };
  const aboutUsPage = () => {
    router.navigate("/about");
  };
  const termsConditionPage = () => {
    router.navigate("/terms-conditions");
  };
  const faqsPage = () => {
    router.navigate("/faqs");
  };
  const privacyPolicyPage = () => {
    router.navigate("/privacy-policy");
  };

  useEffect(() => {
    if (router.pathname == "/search") {
      setIsAutoFocusSearchOn(true);
    } else {
      setIsAutoFocusSearchOn(false);
    }
  }, [router.pathname]);

  // if user is an admin
  useEffect(() => {
    //Nikhil Added code for fetching font and color theme
    auth.onAuthStateChanged((user) => {
      if (user && user.email === `${admin}`) {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }

      const identifier = user?.email || user?.phoneNumber;

      if (identifier === undefined) {
        if (!localStorage.getItem("theme")) {
          localStorage.setItem("theme", "classic");
        }

        if (!localStorage.getItem("fontTheme")) {
          localStorage.setItem("fontTheme", "classic");
        }

        const theme = localStorage.getItem("theme");
        const fontTheme = localStorage.getItem("fontTheme");
        // Update the UI with the new theme and font theme
        const root = document.documentElement;
        root.style.setProperty("--primary-color", themes[theme].primary);
        root.style.setProperty(
          "--primary-dark-color",
          themes[theme].primary_dark
        );
        root.style.setProperty(
          "--primary-light-color",
          themes[theme].primary_light
        );
        root.style.setProperty("--primary-font", fontThemes[fontTheme].poppins);
      }

      fetch(`${url}/api/user-data/${encodeURIComponent(identifier)}`)
        .then((response) => {
          if (response.ok) {
            return response.json();
          } else {
            throw new Error("Failed to fetch user data.");
          }
        })
        .then((data) => {
          setUserDataMongoDb(data);
          // Update the UI with the new theme and font theme
          const root = document.documentElement;
          root.style.setProperty(
            "--primary-color",
            themes[data?.theme].primary
          );
          root.style.setProperty(
            "--primary-dark-color",
            themes[data?.theme].primary_dark
          );
          root.style.setProperty(
            "--primary-light-color",
            themes[data?.theme].primary_light
          );
          root.style.setProperty(
            "--primary-font",
            fontThemes[data?.fontTheme].poppins
          );

          const role = data?.role;

          const userId = data?._id;
          setIsUserID(data?._id);

          setRole(role);
          console.log("role:", role);
          if (role == "Buyer") {
            setIsBuyer(true);
          } else if (role == "Seller") {
            setIsSeller(true);
          }
        })
        .catch((error) => console.error("Error:", error)); //Mongodb API Call for getting user details
    });
  }, []);

  // navigation
  const NAVIGATION = [
    {
      segment: "dashboard",
      title: t("dashboard"),
      icon: <DashboardRounded />,
    },
    {
      segment: "search",
      title: t("search"),
      icon: <SearchRounded />,
    },
    ...(userDataMongoDb
      ? [
          {
            segment: "profile",
            title: t("profile"),
            icon: <PersonRounded />,
          },
        ]
      : []),
    ...(isAdmin
      ? [
          {
            segment: "list-buyers",
            title: t("listBuyers"),
            icon: <LocalMallRounded />,
          },
          {
            segment: "list-sellers",
            title: t("listSellers"),
            icon: <StorefrontRounded />,
          },

          {
            segment: "list-all-plots",
            title: t("list-all-plots"),
            icon: <FeaturedPlayListRounded />,
          },
          {
            segment: "manage-crops",
            title: t("manageCrops"),
            icon: <CropRounded />,
          },

          {
            segment: "manage-plans",
            title: t("managePlans"),
            icon: <CardMembershipRounded />,
          },

          {
            segment: "manage-dashboard",
            title: "Manage Dashboard",
            icon: <DashboardRounded />,
          },
        ]
      : [
          ...(isSeller
            ? [
                {
                  segment: "list-property",
                  title: t("view-plot"),
                  icon: <FeaturedPlayListRounded />,
                },
                {
                  segment: "buyed-plans-seller",
                  title: "Buyed Plans",
                  icon: <ShoppingBagRounded />,
                },
              ]
            : [
                {
                  segment: "list-property",
                  title: t("list-plot"),
                  icon: <FeaturedPlayListRounded />,
                },
              ]),

          {
            segment: "plans-pricing",
            title: t("plans-pricing"),
            icon: <CardMembershipRounded />,
          },
          ...(isBuyer
            ? [
                {
                  segment: "wishlist/:userId",
                  title: t("wishlist"),
                  icon: <FavoriteRounded />,
                },
                {
                  segment: "viewed-plots/:userId",
                  title: "Viewed Plots",
                  icon: <PageviewRounded />,
                },
                {
                  segment: "buyed-plans",
                  title: "Buyed Plans",
                  icon: <ShoppingBagRounded />,
                },
              ]
            : []),

          {
            segment: "terms-conditions",
            title: "Terms & Condiions",
            icon: <GavelRounded />,
          },
          {
            segment: "privacy-policy",
            title: "Privacy Policy",
            icon: <ShieldRounded />,
          },
          {
            segment: "faqs",
            title: "FAQs",
            icon: <QuizRounded />,
          },
          {
            segment: "settings",
            title: t("settings"),
            icon: <SettingsRounded />,
          },
          {
            segment: "about",
            title: t("about"),
            icon: <InfoRounded />,
          },
          {
            segment: "support",
            title: t("support"),
            icon: <SupportAgentRounded />,
          },
        ]),
  ];

  const darkTheme = createTheme({
    palette: {
      mode: "dark",
    },
  });

  const renderPageContent = () => {
    console.log("router:", router.pathname);
    switch (router.pathname) {
      // case "/home":
      //   return <Home userData={userDataMongoDb} />;
      case "/dashboard":
        return (
          <Home
            role={role}
            userData={userDataMongoDb}
            setUserData={setUserDataMongoDb}
            // handleUserProfilePage={handleUserProfilePage}
            handleListPlotPage={handleListPlotPage}
            aboutUsPage={aboutUsPage}
            termsConditionPage={termsConditionPage}
            privacyPolicyPage={privacyPolicyPage}
            faqsPage={faqsPage}
          />
        );
      case "/searchbar":
        return (
          <SearchBar
            keyword={keyword}
            setKeyword={setKeyword}
            isAutoFocusSearchOn={isAutoFocusSearchOn}
            setIsAutoFocusSearchOn={setIsAutoFocusSearchOn}
          />
        );

      case "/search":
        return (
          <Search
            keyword={keyword}
            userData={userDataMongoDb}
            role={role}
            setUserData={setUserDataMongoDb}
          />
        );
      case "/list-property":
        return (
          <ListPlots
            userData={userDataMongoDb}
            setUserData={setUserDataMongoDb}
          />
        );
      case "/buyed-plans-seller":
        return <PurchasedPlansSeller userData={userDataMongoDb} />;
      case "/manage-crops":
        return isAdmin ? <ManageCropCategory /> : <Home />;
      case "/manage-plans":
        return isAdmin ? <ManagePlans /> : <Home />;
      case "/free-plans":
        return isAdmin ? <FreePlans /> : <Home />;
      case "/manage-dashboard":
        return isAdmin ? <ManageDashboard /> : <Home />;
      // case "/view-plot":
      case "/list-buyers":
        return isAdmin ? <ListBuyers userData={userDataMongoDb} /> : <Home />;
      case "/list-sellers":
        return isAdmin ? <ListSellers /> : <Home />;
      case "/list-all-plots":
        // return isAdmin ? <ListAllPlots /> : <Home />;
        return isAdmin ? <ListPlots userData={userDataMongoDb} /> : <Home />;

      // case "/signup":
      case "/plans-pricing":
        return (
          <PlansPricing
            userData={userDataMongoDb}
            setUserData={setUserDataMongoDb}
          />
        );
      case "/buyed-plans":
        return <PurchasedPlans userData={userDataMongoDb} />;
      case "/profile":
        return <Profile userData={userDataMongoDb} />;
      case "/wishlist/:userId":
        return (
          <Wishlist
            userData={userDataMongoDb}
            role={role}
            setUserData={setUserDataMongoDb}
          />
        );
      case "/viewed-plots/:userId":
        return <ViewedPlots userData={userDataMongoDb} />;
      case "/settings":
        return (
          <Settings
            userData={userDataMongoDb}
            role={role}
            setUserData={setUserDataMongoDb}
            isUserID={isUserID}
          />
        );
      case "/about":
        return <About />;
      case "/support":
        return <Support faqsPage={faqsPage} />;
      case "/terms-conditions":
        return <TermsAndCondition />;
      case "/privacy-policy":
        return <PrivacyPolicy />;
      case "/faqs":
        return <FAQs />;
      default:
        return (
          <Home
            role={role}
            userData={userDataMongoDb}
            setUserData={setUserDataMongoDb}
            searchInputRef={searchInputRef}
            router={router}
            onSearchInputClick={handleSearchInputClick}
            // handleUserProfilePage={handleUserProfilePage}
            handleListPlotPage={handleListPlotPage}
            aboutUsPage={aboutUsPage}
            termsConditionPage={termsConditionPage}
            privacyPolicyPage={privacyPolicyPage}
            faqsPage={faqsPage}
          />
        );
    }
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />

      <StyledDashboard>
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
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontWeight: 600,
                  fontSize: size.title,
                  color: colors.primary_dark,
                }}
              >
                {t("krushiSetu")}
              </Typography>
            ),
          }}
        >
          <DashboardLayout
            slots={{
              toolbarActions: () => (
                <ToolbarActionsSearch
                  onSearchInputClick={handleSearchInputClick}
                  onSearchInputClickHome={handleSearchInputClickHome}
                  keyword={keyword}
                  setKeyword={setKeyword}
                  isAutoFocusSearchOn={isAutoFocusSearchOn}
                  onUpgradePlansClick={handleUpgradePlans}
                  onWishlistClick={handleWishlistPage}
                  userProfilePage={handleUserProfilePage}
                  userSupporPage={handleUserSupporPage}
                  inputRef={searchInputRef}
                  onContactClick={handleContactClick}
                  onHoursClick={handleHoursClick}
                  onFindNowClick={handleListPlotPage}
                />
              ),

              sidebarFooter: SidebarFooter,
            }}
          >
            {renderPageContent()}
          </DashboardLayout>
        </AppProvider>
      </StyledDashboard>
    </ThemeProvider>
  );
};

export default Dashboard;
