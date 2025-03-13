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
  ListItemText,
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
} from "@mui/material";
import ContactPopup from "../components/ViewDetails";
import SearchIcon from "@mui/icons-material/Search";
import TuneIcon from "@mui/icons-material/Tune";
import OutlinedInput from "@mui/material/OutlinedInput";
import { colors, fonts, size } from "../ColorFont/color";

import LocationOnIcon from "@mui/icons-material/LocationOn";
import Carousel from "react-material-ui-carousel";
import { useLocation } from "react-router-dom";
import { CitySelect, StateSelect } from "react-country-state-city";
import {
  Call,
  Close,
  Favorite,
  FavoriteBorder,
  GetApp,
  RestartAlt,
  SubdirectoryArrowRight,
  SwapVert,
  Tune,
  VisibilityOff,
} from "@mui/icons-material";
import EditPlot from "./EditPlot";
import Backdrop from "@mui/material/Backdrop";
import { url } from "../ConstUrl/Url";
import SignUp from "../auth/SignUp";

const categories = ["Apple Farm", "Pomegranate Farm", "Orange Farm"];
const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const Search = ({ userData, keyword, setUserData }) => {
  const userId = userData?._id;

  const [plots, setPlots] = useState([]);
  const location = useLocation();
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
    // if (keyword.trim() === "") {
    //   setPlots([]);
    //   setPageData(null);
    //   return;
    // }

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
    setOpen(false); // Assuming 'open' is a state variable controlling the modal visibility
    handleClearFilter();
  };
  useEffect(() => {
    // ***********************Local Server***********************

    // fetch(`http://localhost:5000/api/get-categories`)

    // ***********************Live Server***********************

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

  if (!pageData) {
    return (
      <>
        <Box sx={{ margin: "14px" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              margin: "14px",
              gap: 2,
              marginBottom: 5,
            }}
          >
            <Box>
              <Skeleton variant="text" sx={{ width: 200, height: 80 }} />
            </Box>

            <Box>
              <Skeleton variant="text" sx={{ width: 200, height: 80 }} />
            </Box>

            <Box sx={{ display: "flex", flexDirection: "row" }}>
              <FormControl size="small" sx={{ width: 200 }}>
                <Skeleton variant="text" sx={{ width: 200, height: 80 }} />
              </FormControl>
            </Box>
            <Box>
              <Button sx={{ borderRadius: 6 }}>
                <Skeleton sx={{ width: 80, height: 40 }} />
              </Button>
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Card
              sx={{
                width: 320,
                borderRadius: 3,
                background: colors.background,
                boxShadow: 1,
              }}
            >
              <Box>
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 2,
                    }}
                  >
                    <Skeleton variant="text" sx={{ width: 200, height: 170 }} />
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      marginTop: 2,
                      gap: 1,
                    }}
                  >
                    <Skeleton variant="text" sx={{ width: 100, height: 20 }} />
                  </Box>
                </CardContent>
                <CardActions
                  disableSpacing
                  sx={{
                    fontWeight: 600,
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    borderTop: "0.5px solid gray",
                  }}
                >
                  <Skeleton sx={{ width: 200, height: 100 }} />
                  <Button>
                    <Skeleton sx={{ width: 100, height: 50 }} />
                  </Button>
                </CardActions>
              </Box>
            </Card>

            <Card
              sx={{
                width: 320,
                borderRadius: 3,
                background: colors.background,
                boxShadow: 1,
              }}
            >
              <Box>
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 2,
                    }}
                  >
                    <Skeleton variant="text" sx={{ width: 200, height: 170 }} />
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      marginTop: 2,
                      gap: 1,
                    }}
                  >
                    <Skeleton variant="text" sx={{ width: 100, height: 20 }} />
                  </Box>
                </CardContent>
                <CardActions
                  disableSpacing
                  sx={{
                    fontWeight: 600,
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    borderTop: "0.5px solid gray",
                  }}
                >
                  <Skeleton sx={{ width: 200, height: 100 }} />
                  <Button>
                    <Skeleton sx={{ width: 100, height: 50 }} />
                  </Button>
                </CardActions>
              </Box>
            </Card>

            <Card
              sx={{
                width: 320,
                borderRadius: 3,
                background: colors.background,
                boxShadow: 1,
              }}
            >
              <Box>
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 2,
                    }}
                  >
                    <Skeleton variant="text" sx={{ width: 200, height: 170 }} />
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      marginTop: 2,
                      gap: 1,
                    }}
                  >
                    <Skeleton variant="text" sx={{ width: 100, height: 20 }} />
                  </Box>
                </CardContent>
                <CardActions
                  disableSpacing
                  sx={{
                    fontWeight: 600,
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    borderTop: "0.5px solid gray",
                  }}
                >
                  <Skeleton sx={{ width: 200, height: 100 }} />
                  <Button>
                    <Skeleton sx={{ width: 100, height: 50 }} />
                  </Button>
                </CardActions>
              </Box>
            </Card>
          </Box>
        </Box>
      </>
    );
  }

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
                width: "700px",
              }}
              open={open}
              anchorEl={anchorEl}
              placement={placement}
              transition
            >
              {({ TransitionProps }) => (
                <Fade {...TransitionProps} timeout={300}>
                  <Paper
                    elevation={10}
                    sx={{
                      borderRadius: "20px",
                      backgroundColor: "#ffffff",
                      boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.15)",
                      p: "14px",
                      width: "100%",
                    }}
                  >
                    {/* Header: Cancel & Reset */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 3,
                      }}
                    >
                      <Typography
                        onClick={handleCancel}
                        sx={{
                          cursor: "pointer",
                          fontWeight: 600,
                          color: "#FF4D4D",
                          transition: "all 0.3s",
                          "&:hover": {
                            color: "#D32F2F",
                            transform: "scale(1.05)",
                          },
                        }}
                      >
                        ✖ Cancel
                      </Typography>
                      <Typography
                        onClick={handleClearFilter}
                        sx={{
                          cursor: "pointer",
                          fontWeight: 600,
                          color: "#1976D2",
                          transition: "all 0.3s",
                          "&:hover": {
                            color: "#1565C0",
                            transform: "scale(1.05)",
                          },
                        }}
                      >
                        🔄 Reset
                      </Typography>
                    </Box>

                    <Divider sx={{ mb: 2, marginTop: -2 }} />

                    {/* Filter Section Grid Layout */}
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 3,
                      }}
                    >
                      {/* State Selection */}
                      <FormControl size="small" fullWidth>
                        <Typography
                          sx={{
                            fontWeight: 500,
                            color: colors.text,
                            mb: 1,
                            fontFamily: fonts.poppins,
                          }}
                        >
                          State
                        </Typography>
                        <StateSelect
                          countryid={countryid}
                          onChange={(e) => {
                            setState(e.name);
                            setstateid(e.id);
                            setPage(1);
                          }}
                          onClick={() => setDisplayCity(true)}
                          placeHolder="Select State"
                          required
                        />
                      </FormControl>

                      {/* Taluka (CitySelect) - Disabled Until State is Selected */}
                      <FormControl size="small" fullWidth>
                        <Typography
                          sx={{
                            fontWeight: 500,
                            color: colors.text,
                            mb: 1,
                            fontFamily: fonts.poppins,
                          }}
                        >
                          Taluka
                        </Typography>

                        {stateid ? (
                          <CitySelect
                            countryid={countryid}
                            stateid={stateid}
                            onChange={(e) => {
                              setTehsil(e.name);
                              setPage(1);
                            }}
                            placeHolder="Select City"
                            required
                          />
                        ) : (
                          <TextField
                            size="small"
                            fullWidth
                            placeholder="Select State First"
                            disabled
                          />
                        )}
                      </FormControl>

                      {/* Category */}
                      <FormControl size="small" fullWidth>
                        <Typography
                          sx={{
                            fontWeight: 500,
                            color: colors.text,
                            mb: 1,
                            fontFamily: fonts.poppins,
                          }}
                        >
                          Category
                        </Typography>
                        <Select
                          value={selectedCategory}
                          displayEmpty // This makes the placeholder visible when no value is selected
                          onChange={(event) => {
                            setSelectedCategory(event.target.value);
                            setSelectedSubCategory(""); // Reset subcategory when category changes
                          }}
                          onClick={() => setDisplayCat(true)}
                          sx={{ color: selectedCategory ? "inherit" : "gray" }} // Change color when placeholder is active
                        >
                          {/* Placeholder */}
                          <MenuItem value="" disabled>
                            Select a Category
                          </MenuItem>

                          {/* Dynamic Category List */}
                          {categories.map((category) => (
                            <MenuItem
                              key={category._id}
                              value={category.categoryType}
                            >
                              {category.categoryType}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>

                      {/* Sub Category */}
                      <FormControl size="small" fullWidth>
                        {/* Label for Select Dropdown */}
                        <Typography
                          sx={{
                            fontWeight: 500,
                            color: colors.text,
                            mb: 1,
                            fontFamily: fonts.poppins,
                          }}
                        >
                          Sub Category
                        </Typography>

                        <Select
                          value={selectedSubCategory}
                          onChange={(event) =>
                            setSelectedSubCategory(event.target.value)
                          }
                          displayEmpty // Ensures the placeholder appears when no selection is made
                          disabled={!selectedCategory} // Disable dropdown if no category is selected
                          sx={{
                            color: selectedSubCategory ? "inherit" : "gray", // Placeholder color
                          }}
                        >
                          {/* Placeholder */}
                          <MenuItem value="" disabled>
                            Select a Subcategory
                          </MenuItem>

                          {/* Dynamic Subcategory List */}
                          {subCategories.length > 0 ? (
                            subCategories.map((subcategory) => (
                              <MenuItem key={subcategory} value={subcategory}>
                                {subcategory}
                              </MenuItem>
                            ))
                          ) : (
                            <MenuItem value="" disabled>
                              No Subcategories Available
                            </MenuItem>
                          )}
                        </Select>
                      </FormControl>

                      <FormControl size="small" fullWidth>
                        <Typography
                          sx={{
                            fontWeight: 500,
                            color: colors.text,
                            mb: 1,
                            fontFamily: fonts.poppins,
                          }}
                        >
                          Status
                        </Typography>
                        <Select
                          value={filterStatus}
                          displayEmpty // Ensures the placeholder is shown when no value is selected
                          onChange={handleSortStatus}
                          sx={{ color: filterStatus ? "inherit" : "gray" }} // Gray color for placeholder
                        >
                          {/* Placeholder */}
                          <MenuItem value="" disabled>
                            Select Status
                          </MenuItem>

                          {/* Status Options */}
                          <MenuItem value="all">All</MenuItem>
                          <MenuItem value="sold">Sold</MenuItem>
                          <MenuItem value="unsold">Unsold</MenuItem>
                        </Select>
                      </FormControl>

                      {/* Sort By Section */}
                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 500,
                            color: colors.text,
                            mb: 1,
                            fontFamily: fonts.poppins,
                          }}
                        >
                          Sort By
                        </Typography>
                        <FormControl size="small" fullWidth>
                          <Select
                            value={sortBy}
                            onChange={handleSort}
                            displayEmpty // Ensures the placeholder is shown when no value is selected
                            sx={{ color: sortBy ? "inherit" : "gray" }} // Gray color for placeholder
                          >
                            {/* Placeholder */}
                            <MenuItem value="" disabled>
                              Sort By
                            </MenuItem>

                            {/* Sorting Options */}
                            <MenuItem value={"area"}>
                              📏 Area: Low To High
                            </MenuItem>
                            <MenuItem value={"-area"}>
                              📏 Area: High To Low
                            </MenuItem>
                            <MenuItem value={"amount"}>
                              💰 Amount: Low To High
                            </MenuItem>
                            <MenuItem value={"-amount"}>
                              💰 Amount: High To Low
                            </MenuItem>
                          </Select>
                        </FormControl>
                      </Box>
                    </Box>
                    {/* select option where he can sort his plots */}
                    {/* check box to set some data */}
                    {userData?.role == "Seller" && (
                      <Box sx={{ mt: 2 }}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={ownPlots}
                              onChange={() => {
                                setOwnPlots(true);
                                setPage(1);
                              }}
                              color="primary"
                            />
                          }
                          label="View my Plots only"
                        />
                      </Box>
                    )}

                    {/* Show Results Button */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        mt: 4,
                      }}
                    >
                      <Button
                        variant="contained"
                        size="large"
                        sx={{
                          fontWeight: 600,
                          backgroundImage: colors.button,
                          width: "100%",
                          borderRadius: 2,
                          fontFamily: fonts.poppins,
                          padding:'8px 20px',
                          fontSize:size.formLabel,
                          textTransform:'none'
                        }}
                        onClick={() => {
                          handleShowResult();
                          setOpen(false);
                        }}
                      >
                        Show Results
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
                  Filter
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
      {plots.length === 0 && (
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
        {plots.map((plot, index) => (
          <Card
            key={index}
            sx={{
              width: "30%",
              borderRadius: "30px",
              background: colors.background,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              border: "1px solid rgba(128, 128, 128, 0.5)", // Light gray with transparency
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
                        backgroundColor: colors.background,
                        opacity: "50%",
                        color: colors.primary_dark,
                        padding: 5,
                        marginInline: 20,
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
                          height: "200px",
                          objectFit: "cover",
                          borderRadius: "30px",
                          padding: "16px",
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
                      height: "200px",
                      objectFit: "cover",
                      borderRadius: "30px",
                      padding: "16px",
                    }}
                  />
                )
              ) : (
                <img
                  src="default/default.png"
                  alt="Default Placeholder"
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "30px",
                    padding: "16px",
                  }}
                />
              )}

              {plot.sponsoredHoursRemaining > 0 && (
                <Box
                  sx={{
                    position: "absolute",
                    zIndex: 10,
                    top: 85,
                    left: -25, // Adjust left position for the corner
                    background: "linear-gradient(to left,#FFD700,#FFD700)",
                    fontFamily: fonts.poppins,
                    color: "black",
                    padding: "6px 42px",
                    transform: "rotate(-45deg)", // Rotate for ribbon effect
                    transformOrigin: "0 0",
                    fontWeight: "bold",
                    fontSize: "12px", // Adjust font size to fit within the ribbon
                  }}
                >
                  SPONSORED
                </Box>
              )}

              <Box
                sx={{
                  position: "absolute",
                  zIndex: 10,
                  top: 15,
                  right: 15,
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 1,
                }}
              >
                {isBuyer && (
                  <Button
                    onClick={() => handleWishlist(plot._id)}
                    sx={{
                      minWidth: 0,
                      padding: 0.5,
                      background: "white",
                      borderRadius: 3,
                      opacity: "90%",
                    }}
                  >
                    {wishlist?.includes(plot._id) ? (
                      <Favorite sx={{ color: "#C91A1A", fontSize: 25 }} /> // Red if plot is in wishlist
                    ) : (
                      <FavoriteBorder sx={{ color: "black", fontSize: 25 }} /> // Green if plot is not in wishlist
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
                  paddingInline: "14px",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.dark,
                  }}
                >
                  {/* Posted at :{" "} */}
                  {new Date(plot.createdAt).toLocaleString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </Typography>

                {/* {isSeller ? (
                <FormControlLabel
                  control={
                    <Android12Switch
                      onChange={() =>
                        handleActivePlot(plot._id, plot?.isAvailable)
                      }
                      checked={plot?.isAvailable}
                    />
                  }
                  label={plot?.isAvailable ? "For Sale" : "Sold"}
                  sx={{ color: "white", fontFamily: fonts.poppins }}
                />
              ) : (
                <Chip
                  size="small"
                  label={plot?.isAvailable ? "For Sale" : "Sold"}
                  sx={{
                    background: plot?.isAvailable
                      ? colors.primary
                      : colors.sold,
                    color: "black",
                    fontFamily: fonts.poppins,
                  }}
                />
              )} */}
                <Chip
                  size="small"
                  label={plot?.isAvailable ? "For Sale" : "Sold"}
                  sx={{
                    background: plot?.isAvailable
                      ? colors.primary
                      : colors.text,
                    color: colors.dark,
                    fontFamily: fonts.poppins,
                  }}
                />
              </Box>

              <Box
                sx={{ marginBottom: 2, marginTop: 2, paddingInline: "14px" }}
              >
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontFamily: fonts.poppins,
                    fontSize: size.label,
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
                  }}
                >
                    <SubdirectoryArrowRight sx={{color: colors.dark}}/>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.subtitle,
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
                  flexDirection: "row",
                  alignItems: "baseline",
                  gap: 1,
                  paddingInline: "14px",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.text,
                    fontWeight: 600,
                    color: colors.dark
                  }}
                >
                  Address:
                </Typography>

                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.dark
                  }}
                >
                  {plot.state || "Unknown State"},{" "}
                  {plot.taluka || "Unknown Taluka"}
                </Typography>
              </Box>
            </Box>

            <Box>
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 2,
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
                        fontSize: size.text,
                        color: colors.dark
                      }}
                    >
                      Area:
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.formLabel,
                        color: colors.dark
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
                        fontSize: size.title,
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
                  {/* Conditional Rendering */}
                  {/* {userData?.role == "Seller" ? (
                  <>
                    <Typography>{plot.contactNumber}</Typography>
                    <Box>
                      <Button onClick={() => handleEditPlot(plot)}>Edit</Button>
                      <Modal
                        open={openEditModal}
                        onClose={handleCloseEditModal}
                        aria-labelledby="modal-modal-title"
                        aria-describedby="modal-modal-description"
                        slots={{ backdrop: Backdrop }}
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
                          <EditPlot
                            plot={editPlot}
                            onClose={handleCloseEditModal}
                            onUpdate={handleUpdatePlot}
                          />
                        </Box>
                      </Modal>
                    </Box>
                  </>
                ) : userData?.purchasedPlots?.includes(plot._id) ? (
                  <Typography>
                    {plot.contactNumber || "no phone number"}
                  </Typography>
                ) : (
                  <Buttonsearch any non existing term then it shows Broken UI
                    variant="contained"
                    sx={{
                      backgroundImage: colors.button,
                      width: "100%",
                      borderRadius: 5,
                    }}
                    onClick={() => handleGetContact(plot)}
                  >
                    Get Contact
                  </Button>
                )} */}
                  {userData?.role == "Seller" ? (
                    <Button
                      variant="contained"
                      sx={{
                        backgroundImage: colors.button,
                        width: "100%",
                        borderRadius: 2,
                        fontFamily: fonts.poppins,
                        padding: "8px 20px",
                        fontSize: size.formLabel,
                        textTransform: "none", // Prevents uppercase text
                      }}
                    >
                      <VisibilityOff sx={{ fontSize: size.label }} />
                      you can't view the contact
                    </Button>
                  ) : userData?.purchasedPlots?.some(
                      (purchasedPlot) => purchasedPlot.plotId === plot._id
                    ) ? (
                    <Box
                      sx={{
                        width: "100%", // Makes it full width
                        display: "flex",
                        justifyContent: "center", // Centers horizontally
                      }}
                    >
                      <Box
                        sx={{
                          textAlign: "center",
                          backgroundColor: "green",
                          borderRadius: 2,
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: 1,
                          padding: "8px 20px",
                          width: "100%", // Ensures it takes full available width
                          maxWidth: "500px", // Optional: Prevents it from being too wide on large screens
                          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)", // Realistic depth
                        }}
                      >
                        <Call sx={{ color: "white" }} />
                        <Typography
                          component="a"
                          href={`tel:${plot.contactNumber}`}
                          sx={{
                            fontFamily: fonts.poppins,
                            fontWeight: 600,
                            fontSize: size.text,
                            color: "white",
                            textDecoration: "none", // Removes underline
                            cursor: "pointer", // Indicates it's clickable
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
                        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)", // Realistic depth
                        padding: "8px 20px",
                        fontSize: size.formLabel,
                        textTransform: "none",
                        color: colors.light
                      }}
                      onClick={() => handleGetContact(plot)}
                    >
                      <GetApp sx={{ fontSize: size.label }} />
                      Get Contact
                    </Button>
                  ) : (
                    <Box
                      sx={{
                        width: "100%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        margin: "0 auto", // Centers the box
                      }}
                    >
                      <Box
                        sx={{
                          display: "inline-block",
                          width: "100%", // Takes full width of parent (80% of the screen)
                          textAlign: "center",
                          padding: "8px 20px",
                          backgroundColor: "#D32F2F", // Red for urgency
                          color: "white",
                          fontWeight: "bold",
                          fontSize: "16px",
                          textTransform: "uppercase",
                          // border: "3px solid white",
                          borderRadius: 2,
                          // transform: "rotate(-10deg)", // Stamp effect
                          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)", // Realistic depth
                          fontFamily: fonts.poppins,
                          textTransform:'none'
                        }}
                      >
                        SOLD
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
            },
          }}
        >
          {/* Close Icon Button */}
          <IconButton
            aria-label="close"
            onClick={handleCloseLogin} // Close the dialog on click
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
            <SignUp onClose={handleCloseLogin} />{" "}
            {/* Render Signup inside popup */}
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
            margin: 4,
          }}
        >
          <Pagination
            count={pageData?.pageCount}
            variant="outlined"
            shape="rounded"
            onChange={handleChange}
            page={page}
          />
        </Box>
      )}
    </Box>
  );
};

export default Search;
