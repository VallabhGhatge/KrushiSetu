import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  TextField,
  IconButton,
  FormControl,
  Select,
  MenuItem,
  Checkbox,
  Pagination,
  Skeleton,
  FormControlLabel,
  styled,
  Switch,
  Modal,
  Paper,
  Grid,
  Divider,
  Popper,
  Fade,
  DialogContent,
  Dialog,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import ContactPopup from "../components/ViewDetails";
import { colors, fonts, size } from "../ColorFont/color";
import { useTranslation } from "react-i18next";
import Carousel from "react-material-ui-carousel";
import { CitySelect, StateSelect } from "react-country-state-city";
import {
  Call,
  Close,
  Favorite,
  FavoriteBorder,
  GetApp,
  SubdirectoryArrowRight,
  Tune,
  VisibilityOff,
} from "@mui/icons-material";
import { url } from "../ConstUrl/Url";
import SignUp from "../auth/SignUp";

const Search = ({ userData, keyword, setUserData }) => {
  const userId = userData?._id;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { t } = useTranslation();

  const [plots, setPlots] = useState([]);
  const [filterCategory, setFilterCategory] = useState([]);
  const [state, setState] = useState("");
  const [tehsil, setTehsil] = useState("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("");
  const [isSeller, setIsSeller] = useState(false);
  const [isBuyer, setIsBuyer] = useState(false);
  const [pageData, setPageData] = useState(null);
  const [countryid, setCountryid] = useState(101);
  const [stateid, setstateid] = useState(0);
  const [openPopup, setOpenPopup] = useState(false);
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [isUpgradePopupOpen, setOpenUpgradePopup] = useState(false);
  const [plotDetails, setPlotDetails] = useState();
  const [isChange, setIsChange] = useState(false);
  const [available, setAvailable] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [editPlot, setEditPlot] = useState(null);
  const [isModalClosed, setIsModalClosed] = useState(false);
  const role = userData?.role;
  const [wishlist, setWishlist] = useState(userData?.wishlist);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [open, setOpen] = React.useState(false);
  const [placement, setPlacement] = React.useState();
  const [showResult, setShowResult] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(""); // Selected category
  const [subCategories, setSubCategories] = useState([]);
  const [categories, setCategories] = useState([]); // To store fetched categories
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [filterSubCategory, setFilterSubCategory] = useState([]);
  const [displayCity, setDisplayCity] = useState(false);
  const [displayCat, setDisplayCat] = useState(false);
  const [purchasedPlots, setPurchasedPlots] = useState(null);
  const [isContactPopClose, setIsContactPopClose] = useState(false);
  const [renderPage, setRenderPage] = useState(false);
  const [contactPopupClosed, setContactPopupClosed] = useState(false);
  const [openContactModal, setOpenContactModal] = useState(false);
  const [contactNumber, setContactNumber] = useState("");
  const [openLogin, setOpenLogin] = useState(false);
  const [filterStatus, setFilterStatus] = useState("");
  const [statusClicked, setStatusClicked] = useState(false);
  const [ownPlots, setOwnPlots] = useState(false);
  const [showResultsClicked, setShowResultsClicked] = useState(false);

  const ContactModal = ({ open, onClose, contactNumber }) => {
    return (
      <Modal
        open={open}
        onClose={onClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            border: "2px solid #000",
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Contact Details
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Contact Number: {contactNumber || "N/A"}
          </Typography>
          <Button onClick={onClose} sx={{ mt: 2 }}>
            Close
          </Button>
        </Box>
      </Modal>
    );
  };
  const handleSearch = async () => {
    const Android12Switch = styled(Switch)(({ theme }) => ({
      padding: 8,
      "& .MuiSwitch-track": {
        borderRadius: 22 / 2,
        "&::before, &::after": {
          content: '""',
          position: "absolute",
          top: "50%",
          transform: "translateY(-50%)",
          width: 16,
          height: 16,
        },
        "&::before": {
          backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 24 24"><path fill="${encodeURIComponent(
            theme.palette.getContrastText(theme.palette.primary.main)
          )}" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/></svg>')`,
          left: 12,
        },
        "&::after": {
          backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 24 24"><path fill="${encodeURIComponent(
            theme.palette.getContrastText(theme.palette.primary.main)
          )}" d="M19,13H5V11H19V13Z" /></svg>')`,
          right: 12,
        },
      },
      "& .MuiSwitch-thumb": {
        boxShadow: "none",
        width: 16,
        height: 16,
        margin: 2,
      },
    }));

    try {
      // let URI = `${url}/api/plots?category=${filterCategory.join(",")}&state=${state}&tehsil=${tehsil}&page=${page}&sortby=${sortBy}&search=${keyword}`;
      let URI = `${url}/api/plots?category=${filterCategory.join(",")}&subCategory=${filterSubCategory}&state=${state}&tehsil=${tehsil}&page=${page}&sortby=${sortBy}&search=${keyword}&disabled=false&status=${filterStatus}`;

      if (ownPlots) {
        // URI += `&user=${userId}&disabled=true&disabled=false`;
        URI += `&user=${userId}`;
      }
      const response = await fetch(URI);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setPlots(data.paginatedPlots);
      setPageData(data);
      console.log("Output of API CALL", data);
    } catch (error) {
      console.error("Error fetching search results:", error);
    }
  };
  useEffect(() => {
    fetch(`${url}/api/plots?disabled=false`)
      .then((response) => response.json())
      .then((data) => setPlots(data.paginatedPlots))
      .catch((error) => console.error(error));
  }, [userData]);

  useEffect(() => {
    console.log("User Role: ", role);

    if (role == "Seller") {
      setIsSeller(true);
    } else if (role == "Buyer") {
      setIsBuyer(true);
    }
    handleSearch();
    if (showResultsClicked) {
      setShowResultsClicked(false);
    }
  }, [
    keyword,
    filterCategory,
    filterSubCategory,
    // state,
    // tehsil,
    page,
    // sortBy
    showResult,
    isModalClosed,
    openPopup,
    isContactPopClose,
    statusClicked,
    showResultsClicked,
  ]);

  const handleSort = (event) => {
    const {
      target: { value },
    } = event;
    setSortBy(value);
    setPage(1);
  };

  const handleChangeCat = (event) => {
    const {
      target: { value },
    } = event;
    setFilterCategory(
      // On autofill we get a stringified value.
      typeof value === "string" ? value.split(",") : value
    );
    setPage(1);
  };
  useEffect(() => {
    fetchViewedPlots();
    setContactPopupClosed(false);
  }, [userId, contactPopupClosed, renderPage]);

  useEffect(() => {
    fetchViewedPlots();
  }, [userId, contactPopupClosed, renderPage]);

  const handleCloseContact = () => {
    setOpenPopup(false);
    setContactPopupClosed(true);
  };
  const handleClearFilter = (event) => {
    setShowResult(true);
    setDisplayCity(false);
    setDisplayCat(false);
    setFilterCategory([]);
    setFilterSubCategory([]);
    setState("");
    setTehsil("");
    setSelectedCategory("");
    setSelectedSubCategory("");
    setPage(1);
    setstateid(0);
    setOwnPlots(false);
    setSortBy("");
    setFilterStatus("");
  };

  const handleChange = (event, value) => {
    setPage(value);

    console.log("Page changed", value);
  };

  const handleClick = (newPlacement) => (event) => {
    setAnchorEl(event.currentTarget);
    setOpen((prev) => placement !== newPlacement || !prev);
    setPlacement(newPlacement);
  };

  const handleActivePlot = (plotId, isAvailable) => {
    fetch(`${url}/api/update-plot`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user: userData._id,
        plotId,
        isAvailable: !isAvailable,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        setAvailable(!available);
      })
      .catch((error) => console.error(error));
  };

  const handleEditPlot = (plot) => {
    console.log("plot details after click on edit plot", plot);
    setEditPlot(plot);
    setPlotDetails(plot);

    setOpenEditModal(true);
  };
  const handleClose = () => {
    setRenderPage(true);
  };
  const handleCloseEditModal = () => {
    setOpenEditModal(false);
    setIsModalClosed((prev) => !prev);
  };

  const handleUpdatePlot = (updatedPlot) => {
    setPlots((prevPlots) =>
      prevPlots.map((plot) =>
        plot._id === updatedPlot._id ? { ...plot, ...updatedPlot } : plot
      )
    );
  };

  const handleCancel = () => {
    setOpen(false);
    handleClearFilter();
  };
  useEffect(() => {
    fetch(`${url}/api/get-categories`)
      .then((response) => response.json())
      .then((data) => {
        setCategories(data);
      })
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      const category = categories.find(
        (category) => category.categoryType === selectedCategory
      );
      if (category) {
        setSubCategories(category.subCategories);
      }
    }
  }, [selectedCategory]);

  const handleShowResult = () => {
    setShowResult(true);
    setShowResultsClicked(true);

    if (selectedCategory && selectedSubCategory) {
      setFilterCategory([selectedCategory]);
      setFilterSubCategory(selectedSubCategory);
    } else if (selectedCategory) {
      setFilterCategory([selectedCategory]);
    } else if (selectedSubCategory) {
      setFilterSubCategory(selectedSubCategory);
    }

    if (ownPlots) {
      setFilterCategory([]);
      setFilterSubCategory([]);
      setState("");
      setTehsil("");
      setSelectedCategory("");
      setSelectedSubCategory("");
      setPage(1);
      setstateid(0);
      setFilterStatus("");
      setStatusClicked(false);
    }
    setPage(1);
    setFilterStatus(filterStatus);
  };

  const handleWishlist = (plotId) => {
    const action = wishlist?.includes(plotId) ? "remove" : "add";
    fetch(`${url}/api/wishlist`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: userData?._id,
        plotId,
        action,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (action === "add") {
          setWishlist([...wishlist, plotId]);
        } else {
          setWishlist(wishlist.filter((id) => id !== plotId));
        }
      })
      .catch((error) => console.error(error));
  };
  const handleCloseLogin = () => {
    setOpenLogin(false);
  };
  const handleOpen = () => {
    setOpenLogin(true);
  };
  useEffect(() => {
    if (userData) {
      handleCloseLogin();
    }
  }, [userId]);
  const handleGetContact = (plot) => {
    const userId = userData?._id;
    const plotId = plot?._id;

    if (!userData) {
      handleOpen();
      return;
    } else if (userData.noOfContacts <= 0) {
      // If no contacts and plot details are not already viewed, show upgrade popup
      if (userData?.role === "Seller") {
        alert("Switch to a buyer role to view plot details, contact a seller.");
        return;
      } else {
        if (
          !userData?.purchasedPlots?.some(
            (purchasedPlot) => purchasedPlot.plotId === plotId
          )
        ) {
          setOpenUpgradePopup(true);
          return;
        }
      }
    }

    fetch(`${url}/api/view-plot-details`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        plotId,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message === "Plot details already viewed") {
          setSelectedPlot(plot);
          setOpenPopup(true);
        } else {
          // Decrement noOfContacts and update userData
          setUserData(data.user);
          setSelectedPlot(plot);
          setOpenPopup(true);
        }
      })
      .catch((error) => console.error(error));
  };

  const handleSortStatus = (event) => {
    const {
      target: { value },
    } = event;
    setStatusClicked(true);
    setPage(1);
    setFilterStatus(value);
  };

  useEffect(() => {
    fetchViewedPlots();
  }, [userId]);
  const fetchViewedPlots = () => {
    if (userId) {
      fetch(`${url}/api/purchasedPlots/${userId}`)
        .then((response) => response.json())
        .then((data) => {
          console.log("purchasedPlots data:", data);
          setPurchasedPlots(data.purchasedPlots);
        })
        .catch((error) =>
          console.error("Error fetching purchasedPlots:", error)
        );
    }
  };
  const handleCloseContactModal = () => {
    setOpenContactModal(false);
    setRenderPage(true);
  };
  useEffect(() => {
    if (renderPage) {
      // Render the page again
      fetchViewedPlots();
      setRenderPage(false);
    }
  }, [renderPage]);

  const UpgradePlanPopup = ({ onClose }) => {
    const [open, setOpen] = useState(true);

    const style = {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: 400,
      bgcolor: "background.paper",
      border: "2px solid #000",
      boxShadow: 24,
      p: 4,
    };

    return (
      <Modal open={open} onClose={onClose}>
        <Box sx={{ ...style, p: 4, borderRadius: 3, maxWidth: 400 }}>
          <Card sx={{ boxShadow: 4, p: 3 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontWeight: 600,
                  color: colors.primary_dark,
                  fontSize: size.title,
                }}
              >
                Upgrade Your Plan
              </Typography>
              <Button onClick={onClose} sx={{ minWidth: "auto", p: 0 }}>
                <Close sx={{ color: colors.primary_dark }} />
              </Button>
            </Box>
            <Typography
              sx={{ mb: 3, fontFamily: fonts.poppins, color: colors.text }}
            >
              You need to purchase a plan to view plot contact details.
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
              <Button
                variant="contained"
                color="primary"
                sx={{ borderRadius: 2, backgroundImage: colors.button }}
              >
                Upgrade Plan
              </Button>
            </Box>
          </Card>
        </Box>
      </Modal>
    );
  };

  // if (!pageData) {
  //   return (
  //     <>
  //       <Box sx={{ margin: "14px" }}>
  //         <Box
  //           sx={{
  //             display: "flex",
  //             flexDirection: "row",
  //             alignItems: "center",
  //             margin: "14px",
  //             gap: 2,
  //             marginBottom: 5,
  //           }}
  //         >
  //           <Box>
  //             <Skeleton variant="text" sx={{ width: 200, height: 80 }} />
  //           </Box>

  //           <Box>
  //             <Skeleton variant="text" sx={{ width: 200, height: 80 }} />
  //           </Box>

  //           <Box sx={{ display: "flex", flexDirection: "row" }}>
  //             <FormControl size="small" sx={{ width: 200 }}>
  //               <Skeleton variant="text" sx={{ width: 200, height: 80 }} />
  //             </FormControl>
  //           </Box>
  //           <Box>
  //             <Button sx={{ borderRadius: 6 }}>
  //               <Skeleton sx={{ width: 80, height: 40 }} />
  //             </Button>
  //           </Box>
  //         </Box>

  //         <Box
  //           sx={{
  //             display: "flex",
  //             flexDirection: "row",
  //             justifyContent: "center",
  //             alignItems: "center",
  //             gap: 4,
  //           }}
  //         >
  //           <Card
  //             sx={{
  //               width: 320,
  //               borderRadius: 3,
  //               background: colors.background,
  //               boxShadow: 1,
  //             }}
  //           >
  //             <Box>
  //               <CardContent>
  //                 <Box
  //                   sx={{
  //                     display: "flex",
  //                     flexDirection: "row",
  //                     alignItems: "center",
  //                     justifyContent: "space-between",
  //                     marginBottom: 2,
  //                   }}
  //                 >
  //                   <Skeleton variant="text" sx={{ width: 200, height: 170 }} />
  //                 </Box>
  //                 <Box
  //                   sx={{
  //                     display: "flex",
  //                     flexDirection: "row",
  //                     alignItems: "center",
  //                   }}
  //                 >
  //                   <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
  //                 </Box>
  //                 <Box
  //                   sx={{
  //                     display: "flex",
  //                     flexDirection: "row",
  //                     alignItems: "center",
  //                     marginTop: 2,
  //                     gap: 1,
  //                   }}
  //                 >
  //                   <Skeleton variant="text" sx={{ width: 100, height: 20 }} />
  //                 </Box>
  //               </CardContent>
  //               <CardActions
  //                 disableSpacing
  //                 sx={{
  //                   fontWeight: 600,
  //                   display: "flex",
  //                   flexDirection: "row",
  //                   justifyContent: "space-between",
  //                   borderTop: "0.5px solid gray",
  //                 }}
  //               >
  //                 <Skeleton sx={{ width: 200, height: 100 }} />
  //                 <Button>
  //                   <Skeleton sx={{ width: 100, height: 50 }} />
  //                 </Button>
  //               </CardActions>
  //             </Box>
  //           </Card>

  //           <Card
  //             sx={{
  //               width: 320,
  //               borderRadius: 3,
  //               background: colors.background,
  //               boxShadow: 1,
  //             }}
  //           >
  //             <Box>
  //               <CardContent>
  //                 <Box
  //                   sx={{
  //                     display: "flex",
  //                     flexDirection: "row",
  //                     alignItems: "center",
  //                     justifyContent: "space-between",
  //                     marginBottom: 2,
  //                   }}
  //                 >
  //                   <Skeleton variant="text" sx={{ width: 200, height: 170 }} />
  //                 </Box>
  //                 <Box
  //                   sx={{
  //                     display: "flex",
  //                     flexDirection: "row",
  //                     alignItems: "center",
  //                   }}
  //                 >
  //                   <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
  //                 </Box>
  //                 <Box
  //                   sx={{
  //                     display: "flex",
  //                     flexDirection: "row",
  //                     alignItems: "center",
  //                     marginTop: 2,
  //                     gap: 1,
  //                   }}
  //                 >
  //                   <Skeleton variant="text" sx={{ width: 100, height: 20 }} />
  //                 </Box>
  //               </CardContent>
  //               <CardActions
  //                 disableSpacing
  //                 sx={{
  //                   fontWeight: 600,
  //                   display: "flex",
  //                   flexDirection: "row",
  //                   justifyContent: "space-between",
  //                   borderTop: "0.5px solid gray",
  //                 }}
  //               >
  //                 <Skeleton sx={{ width: 200, height: 100 }} />
  //                 <Button>
  //                   <Skeleton sx={{ width: 100, height: 50 }} />
  //                 </Button>
  //               </CardActions>
  //             </Box>
  //           </Card>

  //           <Card
  //             sx={{
  //               width: 320,
  //               borderRadius: 3,
  //               background: colors.background,
  //               boxShadow: 1,
  //             }}
  //           >
  //             <Box>
  //               <CardContent>
  //                 <Box
  //                   sx={{
  //                     display: "flex",
  //                     flexDirection: "row",
  //                     alignItems: "center",
  //                     justifyContent: "space-between",
  //                     marginBottom: 2,
  //                   }}
  //                 >
  //                   <Skeleton variant="text" sx={{ width: 200, height: 170 }} />
  //                 </Box>
  //                 <Box
  //                   sx={{
  //                     display: "flex",
  //                     flexDirection: "row",
  //                     alignItems: "center",
  //                   }}
  //                 >
  //                   <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
  //                 </Box>
  //                 <Box
  //                   sx={{
  //                     display: "flex",
  //                     flexDirection: "row",
  //                     alignItems: "center",
  //                     marginTop: 2,
  //                     gap: 1,
  //                   }}
  //                 >
  //                   <Skeleton variant="text" sx={{ width: 100, height: 20 }} />
  //                 </Box>
  //               </CardContent>
  //               <CardActions
  //                 disableSpacing
  //                 sx={{
  //                   fontWeight: 600,
  //                   display: "flex",
  //                   flexDirection: "row",
  //                   justifyContent: "space-between",
  //                   borderTop: "0.5px solid gray",
  //                 }}
  //               >
  //                 <Skeleton sx={{ width: 200, height: 100 }} />
  //                 <Button>
  //                   <Skeleton sx={{ width: 100, height: 50 }} />
  //                 </Button>
  //               </CardActions>
  //             </Box>
  //           </Card>
  //         </Box>
  //       </Box>
  //     </>
  //   );
  // }

  return (
    <Box sx={{ background: colors.background3 }}>
      <ContactModal
        open={openContactModal}
        onClose={handleCloseContactModal}
        contactNumber={contactNumber}
      />
      {isUpgradePopupOpen && (
        <UpgradePlanPopup onClose={() => setOpenUpgradePopup(false)} />
      )}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: 4,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            margin: "14px",
            gap: 2,
          }}
        >
          <Box
            sx={{
              position: "relative",
            }}
          >
            {open && (
              <Box
                sx={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  backgroundColor: "rgba(0, 0, 0, 0.4)", // Gray backdrop
                  zIndex: 1299,
                }}
              />
            )}
            <Popper
              sx={{
                zIndex: 1300,
                width: isMobile ? "90vw" : "700px", // Responsive width
                maxWidth: "80vw", // Ensure it doesn't overflow on mobile
              }}
              open={open}
              anchorEl={anchorEl}
              placement={isMobile ? "bottom" : placement} // Adjust placement for mobile
              transition
            >
              {({ TransitionProps }) => (
                <Fade {...TransitionProps} timeout={300}>
                  <Paper
                    elevation={isMobile ? 5 : 10} // Less elevation on mobile
                    sx={{
                      borderRadius: isMobile ? "12px" : "20px", // Smaller radius on mobile
                      backgroundColor: "#ffffff",
                      boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.15)",
                      p: isMobile ? "10px" : "14px", // Less padding on mobile
                      width: "100%",
                      maxHeight: isMobile ? "80vh" : "none", // Limit height on mobile
                      overflowY: isMobile ? "auto" : "visible", // Scrollable on mobile
                    }}
                  >
                    {/* Header: Cancel & Reset */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: isMobile ? 2 : 3, // Smaller margin on mobile
                      }}
                    >
                      <Typography
                        onClick={handleCancel}
                        sx={{
                          cursor: "pointer",
                          fontWeight: 600,
                          color: "#FF4D4D",
                          transition: "all 0.3s",
                          fontSize: isMobile ? "0.875rem" : "1rem", // Smaller text on mobile
                          "&:hover": {
                            color: "#D32F2F",
                            transform: "scale(1.05)",
                          },
                        }}
                      >
                        ✖ {t("cancel")}
                      </Typography>
                      <Typography
                        onClick={handleClearFilter}
                        sx={{
                          cursor: "pointer",
                          fontWeight: 600,
                          color: "#1976D2",
                          transition: "all 0.3s",
                          fontSize: isMobile ? "0.875rem" : "1rem", // Smaller text on mobile
                          "&:hover": {
                            color: "#1565C0",
                            transform: "scale(1.05)",
                          },
                        }}
                      >
                        🔄 {t("reset")}
                      </Typography>
                    </Box>

                    <Divider
                      sx={{
                        mb: isMobile ? 1 : 2,
                        marginTop: isMobile ? -1 : -2,
                      }}
                    />

                    {/* Filter Section Grid Layout */}
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", // Single column on mobile
                        gap: isMobile ? 2 : 3, // Smaller gap on mobile
                      }}
                    >
                      {/* State Selection */}
                      <FormControl
                        size={isMobile ? "small" : "medium"}
                        fullWidth
                      >
                        <Typography
                          sx={{
                            fontWeight: 500,
                            color: colors.text,
                            mb: 1,
                            fontFamily: fonts.poppins,
                            fontSize: isMobile ? "0.875rem" : "1rem", // Smaller text on mobile
                          }}
                        >
                          {t("state")}
                        </Typography>
                        <StateSelect
                          countryid={countryid}
                          onChange={(e) => {
                            setState(e.name);
                            setstateid(e.id);
                            setPage(1);
                          }}
                          onClick={() => setDisplayCity(true)}
                          placeHolder={t("selectState")}
                          required
                          sx={{
                            "& .MuiSelect-select": {
                              fontSize: isMobile ? "0.875rem" : "1rem",
                              padding: isMobile ? "8px 12px" : "10px 14px",
                            },
                          }}
                        />
                      </FormControl>

                      {/* Taluka (CitySelect) */}
                      <FormControl
                        size={isMobile ? "small" : "medium"}
                        fullWidth
                      >
                        <Typography
                          sx={{
                            fontWeight: 500,
                            color: colors.text,
                            mb: 1,
                            fontFamily: fonts.poppins,
                            fontSize: isMobile ? "0.875rem" : "1rem",
                          }}
                        >
                          {t("tahsil")}
                        </Typography>
                        {stateid ? (
                          <CitySelect
                            countryid={countryid}
                            stateid={stateid}
                            onChange={(e) => {
                              setTehsil(e.name);
                              setPage(1);
                            }}
                            placeHolder={t("selectTahsil")}
                            required
                            sx={{
                              "& .MuiSelect-select": {
                                fontSize: isMobile ? "0.875rem" : "1rem",
                                padding: isMobile ? "8px 12px" : "10px 14px",
                              },
                            }}
                          />
                        ) : (
                          <TextField
                            size={isMobile ? "small" : "small"}
                            fullWidth
                            placeholder={t("selectStateFirst")}
                            disabled
                            InputProps={{
                              style: {
                                fontSize: isMobile ? "0.875rem" : "1rem",
                              },
                            }}
                          />
                        )}
                      </FormControl>

                      {/* Category */}
                      <FormControl
                        size={isMobile ? "small" : "medium"}
                        fullWidth
                      >
                        <Typography
                          sx={{
                            fontWeight: 500,
                            color: colors.text,
                            mb: 1,
                            fontFamily: fonts.poppins,
                            fontSize: isMobile ? "0.875rem" : "1rem",
                          }}
                        >
                          {t("category")}
                        </Typography>
                        <Select
                          value={selectedCategory}
                          displayEmpty
                          onChange={(event) => {
                            setSelectedCategory(event.target.value);
                            setSelectedSubCategory("");
                          }}
                          onClick={() => setDisplayCat(true)}
                          sx={{
                            "& .MuiSelect-select": {
                              fontSize: isMobile ? "0.875rem" : "1rem",
                              padding: isMobile ? "8px 12px" : "10px 14px",
                            },
                            color: selectedCategory ? "inherit" : "gray",
                          }}
                        >
                          <MenuItem
                            value=""
                            disabled
                            sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                          >
                            {t("selectCategory")}
                          </MenuItem>
                          {categories.map((category) => (
                            <MenuItem
                              key={category._id}
                              value={category.categoryType}
                              sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                            >
                              {category.categoryType}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>

                      {/* Sub Category */}
                      <FormControl
                        size={isMobile ? "small" : "medium"}
                        fullWidth
                      >
                        <Typography
                          sx={{
                            fontWeight: 500,
                            color: colors.text,
                            mb: 1,
                            fontFamily: fonts.poppins,
                            fontSize: isMobile ? "0.875rem" : "1rem",
                          }}
                        >
                          {t("subCategory")}
                        </Typography>
                        <Select
                          value={selectedSubCategory}
                          onChange={(event) =>
                            setSelectedSubCategory(event.target.value)
                          }
                          disabled={!selectedCategory}
                          displayEmpty
                          sx={{
                            "& .MuiSelect-select": {
                              fontSize: isMobile ? "0.875rem" : "1rem",
                              padding: isMobile ? "8px 12px" : "10px 14px",
                            },
                          }}
                          renderValue={(selected) => {
                            if (!selected) {
                              return (
                                <span
                                  style={{
                                    color: !selectedCategory
                                      ? "#e0e0e0"
                                      : "#a8a8a8",
                                    fontSize: isMobile ? "0.875rem" : "1rem",
                                  }}
                                >
                                  {!selectedCategory
                                    ? t("noSubCategory")
                                    : t("selectSubCategory")}
                                </span>
                              );
                            }
                            return selected;
                          }}
                        >
                          <MenuItem
                            disabled
                            value=""
                            sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                          >
                            <em>{t("selectSubCategory")}</em>
                          </MenuItem>
                          {subCategories.map((subcategory) => (
                            <MenuItem
                              key={subcategory}
                              value={subcategory}
                              sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                            >
                              {subcategory}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>

                      {/* Status */}
                      <FormControl
                        size={isMobile ? "small" : "medium"}
                        fullWidth
                      >
                        <Typography
                          sx={{
                            fontWeight: 500,
                            color: colors.text,
                            mb: 1,
                            fontFamily: fonts.poppins,
                            fontSize: isMobile ? "0.875rem" : "1rem",
                          }}
                        >
                          {t("status")}
                        </Typography>
                        <Select
                          value={filterStatus}
                          displayEmpty
                          onChange={handleSortStatus}
                          sx={{
                            "& .MuiSelect-select": {
                              fontSize: isMobile ? "0.875rem" : "1rem",
                              padding: isMobile ? "8px 12px" : "10px 14px",
                            },
                            color: filterStatus ? "inherit" : "gray",
                          }}
                        >
                          <MenuItem
                            value=""
                            disabled
                            sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                          >
                            {t("selectStatus")}
                          </MenuItem>
                          <MenuItem
                            value="all"
                            sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                          >
                            {t("all")}
                          </MenuItem>
                          <MenuItem
                            value="sold"
                            sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                          >
                            {t("sold")}
                          </MenuItem>
                          <MenuItem
                            value="unsold"
                            sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                          >
                            {t("forSale")}
                          </MenuItem>
                        </Select>
                      </FormControl>

                      {/* Sort By Section */}
                      <FormControl
                        size={isMobile ? "small" : "medium"}
                        fullWidth
                      >
                        <Typography
                          sx={{
                            fontWeight: 500,
                            color: colors.text,
                            mb: 1,
                            fontFamily: fonts.poppins,
                            fontSize: isMobile ? "0.875rem" : "1rem",
                          }}
                        >
                          {t("sortBy")}
                        </Typography>
                        <Select
                          value={sortBy}
                          onChange={handleSort}
                          displayEmpty
                          sx={{
                            "& .MuiSelect-select": {
                              fontSize: isMobile ? "0.875rem" : "1rem",
                              padding: isMobile ? "8px 12px" : "10px 14px",
                            },
                            color: sortBy ? "inherit" : "gray",
                          }}
                        >
                          <MenuItem
                            value=""
                            disabled
                            sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                          >
                            {t("sortBy")}
                          </MenuItem>
                          <MenuItem
                            value={"area"}
                            sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                          >
                            📏 {t("sortArea1")}
                          </MenuItem>
                          <MenuItem
                            value={"-area"}
                            sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                          >
                            📏 {t("sortArea2")}
                          </MenuItem>
                          <MenuItem
                            value={"amount"}
                            sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                          >
                            💰 {t("sortAmount1")}
                          </MenuItem>
                          <MenuItem
                            value={"-amount"}
                            sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                          >
                            💰 {t("sortAmount2")}
                          </MenuItem>
                        </Select>
                      </FormControl>
                    </Box>

                    {/* Seller-specific checkbox */}
                    {userData?.role == "Seller" && (
                      <Box sx={{ mt: isMobile ? 1 : 2 }}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={ownPlots}
                              onChange={() => {
                                setOwnPlots(!ownPlots);
                                setPage(1);
                              }}
                              color="primary"
                              size={isMobile ? "small" : "medium"}
                            />
                          }
                          label={
                            <Typography
                              sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                            >
                              {t("myPlots")}
                            </Typography>
                          }
                        />
                      </Box>
                    )}

                    {/* Show Results Button */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        mt: isMobile ? 2 : 4, // Smaller margin on mobile
                      }}
                    >
                      <Button
                        variant="contained"
                        size={isMobile ? "medium" : "large"}
                        sx={{
                          fontWeight: 600,
                          backgroundImage: colors.button,
                          width: "100%",
                          borderRadius: 2,
                          fontFamily: fonts.poppins,
                          padding: isMobile ? "6px 16px" : "8px 20px",
                          fontSize: isMobile ? "0.875rem" : size.formLabel,
                          textTransform: "none",
                        }}
                        onClick={() => {
                          handleShowResult();
                          setOpen(false);
                        }}
                      >
                        {t("showResult")}
                      </Button>
                    </Box>
                  </Paper>
                </Fade>
              )}
            </Popper>
          </Box>

          <Grid container sx={{ justifyContent: "center" }}>
            <Grid item>
              <Box
                sx={{ display: "flex", flexDirection: "row", gap: 0.5 }}
                onClick={handleClick("bottom-end")}
              >
                <Tune sx={{ color: colors.primary_dark, cursor: "pointer" }} />
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontWeight: 600,
                    color: colors.primary_dark,
                    cursor: "pointer",
                  }}
                >
                  {t("filter")}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
      {navigator.onLine && plots.length === 0 && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            textAlign: "center",
            animation: "fadeIn 0.5s ease-in-out",
            height: "100vh",
          }}
        >
          <Box
            component="img"
            src="NoPlotFound.png" // Update with the correct path
            alt="No Document Found"
            sx={{ width: 250, height: "auto" }}
          />
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontWeight: 700,
              fontSize: "24px",
            }}
          >
            SORRY!
          </Typography>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontWeight: 400,
              color: colors.text,
              fontSize: "16px",
            }}
          >
            We haven't found any Plot
          </Typography>
        </Box>
      )}

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 5,
          justifyContent: "center",
          margin: "14px",
          marginTop: 0,
        }}
      >
        {plots.length === 0
          ? // Skeleton for placeholder cards
            Array.from({ length: isMobile ? 2 : 6 }).map((_, index) => (
              <Card
                key={index}
                sx={{
                  width: isMobile ? "100%" : "30%",
                  borderRadius: isMobile ? "20px" : "30px",
                  background: colors.background,
                  border: "1px solid rgba(128, 128, 128, 0.5)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  mb: isMobile ? 2 : 0,
                }}
              >
                {/* Skeleton for Image */}
                <Skeleton
                  variant="rectangular"
                  width="100%"
                  height={isMobile ? 150 : 200}
                  sx={{
                    borderRadius: isMobile ? "20px" : "30px",
                    margin: isMobile ? "10px" : "14px",
                  }}
                />

                {/* Skeleton for Content */}
                <CardContent sx={{ p: isMobile ? "10px" : "16px" }}>
                  <Skeleton
                    variant="text"
                    width="60%"
                    height={isMobile ? 24 : 30}
                  />
                  <Skeleton
                    variant="text"
                    width="40%"
                    height={isMobile ? 16 : 20}
                    sx={{ mt: 1 }}
                  />
                  <Skeleton
                    variant="text"
                    width="50%"
                    height={isMobile ? 16 : 20}
                    sx={{ mt: 1 }}
                  />
                  <Skeleton
                    variant="rectangular"
                    width="100%"
                    height={isMobile ? 32 : 40}
                    sx={{
                      borderRadius: 2,
                      mt: isMobile ? 1.5 : 2,
                    }}
                  />
                </CardContent>
              </Card>
            ))
          : // Actual cards
            plots.map((plot, index) => (
              <Card
                key={index}
                sx={{
                  width: isMobile ? "100%" : "30%",
                  borderRadius: isMobile ? "20px" : "30px",
                  background: colors.background,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  border: "1px solid rgba(128, 128, 128, 0.5)",
                  mb: isMobile ? 2 : 0,
                }}
              >
                <Box sx={{ position: "relative" }}>
                  {Array.isArray(plot.photos) && plot.photos.length > 0 ? (
                    plot.photos.length > 1 ? (
                      <Carousel
                        autoPlay={false}
                        indicators={false}
                        navButtonsAlwaysVisible
                        navButtonsProps={{
                          style: {
                            backgroundColor: colors.background_light,
                            opacity: "50%",
                            color: colors.primary_dark,
                            padding: isMobile ? 3 : 5,
                            marginInline: isMobile ? 10 : 20,
                          },
                        }}
                      >
                        {plot.photos.map((photo, idx) => (
                          <img
                            key={idx}
                            src={`${url}/${photo}`}
                            alt={`Plot ${index} - Image ${idx}`}
                            style={{
                              width: "100%",
                              height: isMobile ? "150px" : "200px",
                              objectFit: "cover",
                              borderRadius: isMobile ? "20px" : "30px",
                              padding: isMobile ? "10px" : "16px",
                            }}
                          />
                        ))}
                      </Carousel>
                    ) : (
                      <img
                        src={`${url}/${plot.photos[0]}`}
                        alt={`Plot ${index} - Image`}
                        style={{
                          width: "100%",
                          height: isMobile ? "150px" : "200px",
                          objectFit: "cover",
                          borderRadius: isMobile ? "20px" : "30px",
                          padding: isMobile ? "10px" : "16px",
                        }}
                      />
                    )
                  ) : (
                    <img
                      src="default/default.png"
                      alt="Default Placeholder"
                      style={{
                        width: "100%",
                        height: isMobile ? "150px" : "200px",
                        objectFit: "cover",
                        borderRadius: isMobile ? "20px" : "30px",
                        padding: isMobile ? "10px" : "16px",
                      }}
                    />
                  )}

                  {plot.sponsoredHoursRemaining > 0 && (
                    <Box
                      sx={{
                        position: "absolute",
                        zIndex: 10,
                        top: isMobile ? 60 : 85,
                        left: isMobile ? -20 : -25,
                        background: "linear-gradient(to left,#FFD700,#FFD700)",
                        fontFamily: fonts.poppins,
                        color: "black",
                        padding: isMobile ? "4px 30px" : "6px 42px",
                        transform: "rotate(-45deg)",
                        transformOrigin: "0 0",
                        fontWeight: "bold",
                        fontSize: isMobile ? "10px" : "12px",
                      }}
                    >
                      SPONSORED
                    </Box>
                  )}

                  <Box
                    sx={{
                      position: "absolute",
                      zIndex: 10,
                      top: isMobile ? 10 : 15,
                      right: isMobile ? 10 : 15,
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      padding: 0.5,
                    }}
                  >
                    {isBuyer && (
                      <Button
                        onClick={() => handleWishlist(plot._id)}
                        sx={{
                          minWidth: 0,
                          padding: 0.4,
                          background: "white",
                          borderRadius: 2,
                          opacity: "90%",
                        }}
                      >
                        {wishlist?.includes(plot._id) ? (
                          <Favorite
                            sx={{
                              color: "#C91A1A",
                              fontSize: isMobile ? "1rem" : "1.2rem",
                            }}
                          />
                        ) : (
                          <FavoriteBorder
                            sx={{
                              color: "black",
                              fontSize: isMobile ? 20 : 25,
                            }}
                          />
                        )}
                      </Button>
                    )}
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingInline: isMobile ? "10px" : "14px",
                      mt: isMobile ? 1 : 0,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: isMobile ? "0.75rem" : size.formLabel,
                        color: colors.dark,
                      }}
                    >
                      {new Date(plot.createdAt).toLocaleString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </Typography>

                    <Chip
                      size="small"
                      label={plot.isAvailable ? t("forSale") : t("sold")}
                      sx={{
                        background: plot.isAvailable
                          ? `${colors.primary}90`
                          : `${colors.text}90`,
                        color: "black",
                        fontFamily: fonts.poppins,
                        borderRadius: 2,
                      }}
                    />
                  </Box>

                  <Box
                    sx={{
                      marginBottom: isMobile ? 1 : 2,
                      marginTop: isMobile ? 1 : 2,
                      paddingInline: isMobile ? "10px" : "14px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontFamily: fonts.poppins,
                        fontSize: isMobile ? "0.875rem" : size.label,
                        color: colors.dark,
                      }}
                    >
                      {plot.category.map((category, i) => {
                        return (
                          <>
                            {category}
                            {i < plot.category.length - 1 && ", "}{" "}
                          </>
                        );
                      })}
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        mt: isMobile ? 0.5 : 1,
                      }}
                    >
                      <SubdirectoryArrowRight
                        sx={{
                          color: colors.dark,
                          fontSize: isMobile ? "1rem" : "1.25rem",
                        }}
                      />
                      <Typography
                        sx={{
                          fontFamily: fonts.poppins,
                          fontSize: isMobile ? "0.875rem" : size.subtitle,
                          fontWeight: 600,
                          color: colors.primary_dark,
                        }}
                      >
                        {plot.subCategory}
                      </Typography>
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: isMobile ? "column" : "row",
                      alignItems: isMobile ? "flex-start" : "baseline",
                      gap: isMobile ? 0.5 : 1,
                      paddingInline: isMobile ? "10px" : "14px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: isMobile ? "0.875rem" : size.text,
                        fontWeight: 600,
                        color: colors.dark,
                      }}
                    >
                      {t("address")}:
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: isMobile ? "0.75rem" : size.formLabel,
                        color: colors.dark,
                      }}
                    >
                      {plot.state || "Unknown State"},{" "}
                      {plot.taluka || "Unknown Taluka"}
                    </Typography>
                  </Box>
                </Box>

                <Box>
                  <CardContent sx={{ p: isMobile ? "10px" : "16px" }}>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: isMobile ? 1 : 2,
                        gap: 1,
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
                        <Typography
                          sx={{
                            fontWeight: 600,
                            fontFamily: fonts.poppins,
                            fontSize: isMobile ? "0.875rem" : size.text,
                            color: colors.dark,
                          }}
                        >
                          {t("area")}:
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: fonts.poppins,
                            fontSize: isMobile ? "0.75rem" : size.formLabel,
                            color: colors.dark,
                          }}
                        >
                          {plot.area || "N/A"} Ghuntas
                        </Typography>
                      </Box>

                      <Box>
                        <Typography
                          sx={{
                            fontFamily: fonts.poppins,
                            color: colors.primary_dark,
                            fontWeight: 600,
                            fontSize: isMobile ? "1rem" : size.title,
                          }}
                        >
                          ₹{plot.amount || "N/A"}
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        fontWeight: 600,
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                      }}
                    >
                      {userData?.role === "Seller" ? (
                        <Button
                          variant="contained"
                          sx={{
                            backgroundImage: colors.button,
                            width: "100%",
                            borderRadius: 2,
                            fontFamily: fonts.poppins,
                            padding: isMobile ? "6px 12px" : "8px 20px",
                            fontSize: isMobile ? "0.75rem" : size.formLabel,
                            textTransform: "none",
                          }}
                        >
                          <VisibilityOff
                            sx={{
                              fontSize: isMobile ? "0.875rem" : size.label,
                              mr: 0.5,
                            }}
                          />
                          {isMobile
                            ? "No Contact"
                            : "You can't view the contact"}
                        </Button>
                      ) : userData?.purchasedPlots?.some(
                          (purchasedPlot) => purchasedPlot.plotId === plot._id
                        ) ? (
                        <Box
                          sx={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "center",
                          }}
                        >
                          <Box
                            sx={{
                              textAlign: "center",
                              backgroundColor: colors.primary_light,
                              borderRadius: 2,
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              gap: 1,
                              padding: isMobile ? "6px 12px" : "8px 20px",
                              width: "100%",
                              maxWidth: "500px",
                              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)",
                            }}
                          >
                            <Call
                              sx={{
                                color: "white",
                                fontSize: isMobile ? "0.875rem" : "1rem",
                              }}
                            />
                            <Typography
                              component="a"
                              href={`tel:${plot.contactNumber}`}
                              sx={{
                                fontFamily: fonts.poppins,
                                fontWeight: 600,
                                fontSize: isMobile ? "0.75rem" : size.text,
                                color: "white",
                                textDecoration: "none",
                                cursor: "pointer",
                              }}
                            >
                              {plot.contactNumber || "No phone number"}
                            </Typography>
                          </Box>
                        </Box>
                      ) : plot?.isAvailable ? (
                        <Button
                          variant="contained"
                          sx={{
                            backgroundImage: colors.button,
                            width: "100%",
                            borderRadius: 2,
                            fontFamily: fonts.poppins,
                            padding: isMobile ? "6px 12px" : "8px 20px",
                            fontSize: isMobile ? "0.75rem" : size.formLabel,
                            textTransform: "none",
                          }}
                          onClick={() => handleGetContact(plot)}
                        >
                          <GetApp
                            sx={{
                              fontSize: isMobile ? "0.875rem" : size.label,
                              mr: 0.5,
                            }}
                          />
                          {isMobile ? "Contact" : t("getContact")}
                        </Button>
                      ) : (
                        <Box
                          sx={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            margin: "0 auto",
                          }}
                        >
                          <Box
                            sx={{
                              display: "inline-block",
                              width: "100%",
                              textAlign: "center",
                              padding: isMobile ? "6px 12px" : "8px 20px",
                              backgroundColor: "#D32F2F",
                              color: "white",
                              fontWeight: "bold",
                              fontSize: isMobile ? "0.75rem" : "1rem",
                              borderRadius: 2,
                              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)",
                              fontFamily: fonts.poppins,
                              textTransform: "none",
                            }}
                          >
                            {t("sold")}
                          </Box>
                        </Box>
                      )}
                    </Box>
                  </CardContent>
                </Box>
              </Card>
            ))}
        <Dialog
          open={openLogin}
          onClose={handleCloseLogin}
          fullWidth
          maxWidth="md"
          PaperProps={{
            sx: {
              width: isMobile ? "90%" : "50%", // Adjust width based on screen size
              maxWidth: isMobile ? "100%" : "600px", // Ensure a maximum width
              height: "auto",
              maxHeight: "90vh",
              margin: "auto",
              overflow: "auto",
              borderRadius: isMobile ? 3 : 5, // Slightly smaller border radius on mobile
              padding: isMobile ? 2 : 4, // Adjust padding for spacing
            },
          }}
        >
          {/* Close Icon Button */}
          <IconButton
            aria-label="close"
            onClick={handleCloseLogin}
            sx={{
              position: "absolute",
              right: isMobile ? 5 : 10,
              top: isMobile ? 5 : 10,
              zIndex: 1,
              color: "gray",
              "&:hover": {
                backgroundColor: "rgba(0, 0, 0, 0.04)",
              },
            }}
          >
            <Close />
          </IconButton>

          {/* Logo and Welcome Message */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              marginTop: isMobile ? 3 : 5,
            }}
          >
            <img
              src="KrushiSetu.png"
              alt="logo"
              style={{ width: isMobile ? 150 : 200 }} // Scale image size for mobile
            />
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontWeight: 600,
                fontSize: isMobile ? 24 : 30,
                color: colors.primary_dark,
                textAlign: "center", // Center align for better mobile UI
              }}
            >
              Welcome to KrushiSetu
            </Typography>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: isMobile ? 14 : size.subtitle,
                textAlign: "center",
              }}
            >
              Bridge Between Farmers and Exporters
            </Typography>
          </Box>

          {/* Signup Form */}
          <DialogContent
            sx={{
              overflowY: "auto",
              maxHeight: "70vh",
              padding: isMobile ? 2 : 3,
            }}
          >
            <SignUp onClose={handleCloseLogin} />
          </DialogContent>
        </Dialog>

        <ContactPopup
          open={openPopup}
          onClose={() => {
            setIsChange(!isChange);
            setOpenPopup(false);
            setSelectedPlot(null);
          }}
          contactNumber={selectedPlot?.contactNumber}
        />
      </Box>

      {pageData?.pageCount > 1 && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            margin: isMobile ? 2 : 4, // Smaller margin on mobile
          }}
        >
          <Pagination
            count={pageData?.pageCount}
            variant={isMobile ? "text" : "outlined"} // More compact on mobile
            shape="rounded"
            onChange={handleChange}
            page={page}
            size={isMobile ? "small" : "medium"} // Smaller buttons on mobile
            sx={{
              "& .MuiPaginationItem-root": {
                fontSize: isMobile ? "0.75rem" : "0.875rem", // Smaller text on mobile
                minWidth: isMobile ? 32 : 40, // Smaller buttons on mobile
                height: isMobile ? 32 : 40,
                margin: isMobile ? "0 2px" : "0 4px", // Tighter spacing on mobile
              },
              "& .MuiPaginationItem-page.Mui-selected": {
                backgroundColor: colors.primary,
                color: "#fff",
                "&:hover": {
                  backgroundColor: colors.primary_dark,
                },
              },
            }}
            showFirstButton={!isMobile} // Hide first/last buttons on mobile
            showLastButton={!isMobile}
            siblingCount={isMobile ? 0 : 1} // Show fewer page numbers on mobile
            boundaryCount={isMobile ? 1 : 2} // Show fewer boundary items on mobile
          />
        </Box>
      )}
    </Box>
  );
};

export default Search;
