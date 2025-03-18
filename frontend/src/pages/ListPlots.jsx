/* eslint-disable jsx-a11y/img-redundant-alt */
import React, { useState, useEffect, useRef } from "react";
import {
  Alert,
  Box,
  CircularProgress,
  Dialog,
  DialogContent,
  Divider,
  Fade,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  Modal,
  Pagination,
  Paper,
  Popper,
  Skeleton,
  Snackbar,
  styled,
  Switch,
  TextField,
} from "@mui/material";

import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import { colors, fonts, size } from "../ColorFont/color";
import Carousel from "react-material-ui-carousel";
import AddPlots from "../components/AddPlots";
import AddIcon from "@mui/icons-material/Add";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import TuneIcon from "@mui/icons-material/Tune";
import { CitySelect, StateSelect } from "react-country-state-city";
import {
  Call,
  Campaign,
  Close,
  Edit,
  Favorite,
  FavoriteBorder,
  GetApp,
  SubdirectoryArrowRight,
  Tune,
} from "@mui/icons-material";
import ContactPopup from "../components/ViewDetails";
import EditPlot from "./EditPlot";
import { admin, url } from "../ConstUrl/Url";
import SignUp from "../auth/SignUp";
import SponsoredHoursPopup from "./SponsoredHoursPopup";

// const ITEM_HEIGHT = 48;
// const ITEM_PADDING_TOP = 8;
// const MenuProps = {
//   PaperProps: {
//     style: {
//       maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
//       width: 250,
//     },
//   },
// };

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

const ListPlots = ({ userData, setUserData }) => {
  const role = userData?.role;
  const userId = userData?._id;
  const email = userData?.email;

  // const URI = "${url}";

  const [editPlot, setEditPlot] = useState(null);
  const [wishlist, setWishlist] = useState(userData?.wishlist);
  const [isChange, setIsChange] = useState(false);
  const [addPlots, setAddPlots] = useState(false);
  const [showBtn, setShowBtn] = useState(true);
  const [showCard, setShowCard] = useState(true);
  const [plots, setPlots] = useState([]);
  const [isSeller, setIsSeller] = useState(false);
  const [isBuyer, setIsBuyer] = useState(false);
  const [filterCategory, setFilterCategory] = useState([]);
  const [filterSubCategory, setFilterSubCategory] = useState([]);
  const [countryid, setCountryid] = useState(101);
  const [stateid, setstateid] = useState(0);
  const [state, setState] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const [search, setSearch] = useState("");
  const [tehsil, setTehsil] = useState("");
  const [page, setPage] = useState(1);
  const [pageData, setPageData] = useState(null);
  const [sortBy, setSortBy] = useState("");
  const [available, setAvailable] = useState(false);
  const [openPopup, setOpenPopup] = useState(false);
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [isUpgradePopupOpen, setOpenUpgradePopup] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [plotDetails, setPlotDetails] = useState();
  const [isModalClosed, setIsModalClosed] = useState(false);
  const [openSponsoredHoursPopup, setOpenSponsoredHoursPopup] = useState(false);
  const [sponsoredHoursRemaining, setSponsoredHoursRemaining] = useState(0);
  const [plotTimers, setPlotTimers] = useState({});
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [open, setOpen] = React.useState(false);
  const [placement, setPlacement] = React.useState();
  const [showResult, setShowResult] = useState(false);
  // const [clearFilter, setClearFilter] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(""); // Selected category
  const [subCategories, setSubCategories] = useState([]);
  const [categories, setCategories] = useState([]); // To store fetched categories
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [disabledPlots, setDisabledPlots] = useState({});
  const [displayCat, setDisplayCat] = useState(false);
  const [displayCity, setDisplayCity] = useState(false);
  const [isRender, setIsRender] = useState(false);
  const [openToast, setOpenToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [openLogin, setOpenLogin] = useState(false);
  const [filterStatus, setFilterStatus] = useState("");
  const [prevFilterStatus, setPrevFilterStatus] = useState("");
  const [showResultsClicked, setShowResultsClicked] = useState(false);
  const [statusClicked, setStatusClicked] = useState(false);

  useEffect(() => {
    fetch(`${url}/api/get-categories`)
      .then((response) => response.json())
      .then((data) => {
        setCategories(data);
      })
      .catch((error) => console.error(error));
  }, []);
  const handleOpen = () => {
    setOpenLogin(true);
  };
  useEffect(() => {
    if (userData) {
      handleClose();
    }
  }, [userId]);
  const handleClose = () => {
    setOpenLogin(false);
  };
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

  const handleCancel = () => {
    setDisplayCity(false);
    setDisplayCat(false);
    setOpen(false);
  };
  useEffect(() => {
    setPrevFilterStatus(filterStatus);
  }, [filterStatus]);
  const handleDisable = (plotId, isDisabled) => {
    setDisabledPlots((prevDisabledPlots) => ({
      ...prevDisabledPlots,
      [plotId]: isDisabled,
    }));

    fetch(`${url}/api/plots/${plotId}/disable`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ isDisabled }),
    })
      .then((response) => response.json())
      .then((data) => console.log(data))
      .catch((error) => console.error(error));
  };
  const handleClick = (newPlacement) => (event) => {
    setAnchorEl(event.currentTarget);
    setOpen((prev) => placement !== newPlacement || !prev);
    setPlacement(newPlacement);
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
    setSortBy("");
    setFilterStatus("");
    setstateid(0);
  };

  const handleAddPlotClick = () => {
    setAddPlots(true);
    setShowBtn(false);
    setShowCard(false);
    setShowDetails(true);
  };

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
    setPage(1);
    setFilterStatus(filterStatus);
  };

  // Fetch data from the backend
  useEffect(() => {
    // Construct the URL dynamically
    // let URI = `${url}/api/plots?category=${filterCategory.join(",")}&state=${state}&tehsil=${tehsil}&page=${page}&sortby=${sortBy}`;
    let URI = `${url}/api/plots?category=${filterCategory.join(",")}&subCategory=${filterSubCategory}&state=${state}&tehsil=${tehsil}&page=${page}&sortby=${sortBy}&status=${filterStatus}`;

    if (email == `${admin}`) {
      URI += `&disabled=true&disabled=false`;
    } else if (role == "Seller") {
      setIsSeller(true);

      console.log("Seller", role);
      URI += `&user=${userId}&disabled=true&disabled=false`;
    } else if (role == "Buyer") {
      setIsBuyer(true);

      URI += `&disabled=false`;
    } else {
      URI += `&disabled=false`;
    }
    if (sortBy === "sponsoredHoursRemaining") {
      URI += `&sponsoredHoursRemaining=true`;
    }

    //filter data according to category
    fetch(URI)
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Failed to fetch plots.");
        }
      })
      .then((data) => {
        // *************************test purpose for sponser*********************************************
        // plots.sort((a, b) => {
        //   if (a.sponsoredHoursRemaining > b.sponsoredHoursRemaining) {
        //     return -1;
        //   } else if (a.sponsoredHoursRemaining < b.sponsoredHoursRemaining) {
        //     return 1;
        //   } else {
        //     return new Date(b.createdAt) - new Date(a.createdAt);
        //   }
        // });
        // **********************************************************************

        // const sortedPlots = sortAreas(data.paginatedPlots);

        // setPlots(sortedPlots);
        // setPageData(data);

        setPlots(data.paginatedPlots);
        setPageData(data);
      })
      .catch((error) => console.error(error));
    setIsModalClosed(false);
    if (showResultsClicked) {
      setShowResultsClicked(false);
    }
  }, [
    filterCategory,
    filterSubCategory,
    // state,
    // tehsil,
    page,
    // sortBy,
    available,
    userData,
    isModalClosed,
    showResult,
    disabledPlots,
    isRender,
    statusClicked,
    // filterStatus,
    showResultsClicked,
  ]);

  const handleUpdatePlot = (updatedPlot) => {
    setPlots((prevPlots) =>
      prevPlots.map((plot) =>
        plot._id === updatedPlot._id ? { ...plot, ...updatedPlot } : plot
      )
    );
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

  const handleToast = (message) => {
    setToastMessage(message);
    setOpenToast(true);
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

  const handleGetContact = (plot) => {
    const userId = userData?._id;
    const plotId = plot?._id;

    if (!userData) {
      handleOpen();
      return;
    } else if (userData.noOfContacts <= 0) {
      // If no contacts and plot details are not already viewed, show upgrade popup
      if (
        !userData?.purchasedPlots?.some(
          (purchasedPlot) => purchasedPlot.plotId === plotId
        )
      ) {
        setOpenUpgradePopup(true);
        return;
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

  // pagination
  const handleChange = (event, value) => {
    setPage(value);

    // console.log("Page changed", value);
  };

  // edit form function

  const handleEditPlot = (plot) => {
    console.log("plot details after click on edit plot", plot);
    setEditPlot(plot);
    setPlotDetails(plot);

    setOpenEditModal(true);
  };

  const handleCloseEditModal = () => {
    setOpenEditModal(false);
    setIsModalClosed((prev) => !prev);
  };
  const handleSortStatus = (event) => {
    const {
      target: { value },
    } = event;
    setStatusClicked(true);
    setPage(1);
    setFilterStatus(value);
  };
  const handleSort = (event) => {
    const {
      target: { value },
    } = event;
    setSortBy(value);
    setPage(1);
  };

  // ************************************************************************************************
  // ************************************************************************************************

  const handleUpdateSponsoredHours = (plot, sponsoredHoursRemaining) => {
    fetch(`${url}/api/update/`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        plotId: plot._id,
        sponsoredHoursRemaining,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message === "Sponsored hours updated successfully") {
          setSponsoredHoursRemaining(sponsoredHoursRemaining);
        }
      })
      .catch((error) => console.error(error));
  };

  const Timer = () => {
    const [time, setTime] = useState(sponsoredHoursRemaining * 60 * 60); // convert hours to seconds
    const [intervalId, setIntervalId] = useState(null);

    const intervalIdRef = useRef(null);

    useEffect(() => {
      const id = setInterval(() => {
        setTime((prevTime) => {
          if (prevTime <= 0) {
            clearInterval(id);
            handleUpdateSponsoredHours(plots, 0);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);

      intervalIdRef.current = id;

      return () => clearInterval(id);
    }, []);

    const handleStopTimer = () => {
      clearInterval(intervalIdRef.current);
      const remainingHours = Math.floor(time / 3600);
      handleUpdateSponsoredHours(plots, remainingHours);
    };

    return (
      <div>
        <h2> Sponsored Hours Remaining: {formatTime(time)} </h2>
        <button onClick={handleStopTimer}>Stop Timer</button>
      </div>
    );
  };

  const formatTime = (time) => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;

    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    fetch(`${url}/api/get-sponsor-hours`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setSponsoredHoursRemaining(data.sponsoredHoursRemaining);
      })
      .catch((error) => console.error(error));
  }, []);

  const handleAssignSponsoredHours = (plot) => {
    setOpenSponsoredHoursPopup(true);
    setSelectedPlot(plot);
  };
  const handleUpdateUser = (newUserData) => {
    setUserData(newUserData);
  };

  // ***********************************************************************************************
  // ***********************************************************************************************
  useEffect(() => {
    const timers = {};
    plots.forEach((plot) => {
      if (plot.sponsoredHoursRemaining > 0) {
        const timer = setInterval(() => {
          const remainingHours = plot.sponsoredHoursRemaining - 1;
          if (remainingHours > 0) {
            setPlotTimers((prevTimers) => ({
              ...prevTimers,
              [plot._id]: remainingHours,
            }));
          } else {
            clearInterval(timer);
          }
        }, 3600000); // 1 hour interval
        timers[plot._id] = timer;
      }
    });
    return () => {
      Object.values(timers).forEach((timer) => clearInterval(timer));
    };
  }, [plots]);

  // ***********************************************************************************************
  // ***********************************************************************************************

  if (!pageData) {
    return (
      <Box
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!pageData) {
    return (
      <Box sx={{ margin: "14px" }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-end",
          }}
        >
          <Button>
            <Skeleton variant="text" sx={{ width: 100, height: 50 }} />
          </Button>
        </Box>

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
    );
  }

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
            <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
              <Button
                variant="contained"
                fullWidth
                sx={{
                  borderRadius: 2,
                  backgroundImage: colors.button,
                  fontSize: size.formLabel,
                  padding: "8px 20px",
                  textTransform: "none",
                }}
              >
                Upgrade Plan
              </Button>
            </Box>
          </Card>
        </Box>
      </Modal>
    );
  };
  return (
    <Box sx={{ background: colors.background3 }}>
      {isUpgradePopupOpen && (
        <UpgradePlanPopup onClose={() => setOpenUpgradePopup(false)} />
      )}
      <Box sx={{ margin: "14px" }}>
        {userData?.email == `${admin}` && (
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontWeight: 600,
              fontSize: size.title,
              color: colors.primary_dark,
            }}
          >
            Manage Plots
          </Typography>
        )}

        {isSeller && showBtn && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: size.title,
                fontWeight: 600,
                color: colors.primary_dark,
              }}
            >
              Your Plots
            </Typography>
            <Typography sx={{ fontFamily: fonts.poppins }}>
              {sponsoredHoursRemaining > 0 && <Timer />}
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                gap: 0.5,
              }}
            >
              <Box>
                <Button
                  variant="contained"
                  sx={{
                    backgroundImage: colors.button,
                    fontFamily: fonts.poppins,
                    padding: "8px 20px",
                    fontSize: size.formLabel,
                    textTransform: "none", // Prevents automatic uppercase transformation
                  }}
                  startIcon={
                    <AddIcon sx={{ fontSize: "small", color: "white" }} />
                  }
                  onClick={handleAddPlotClick}
                >
                  Add Plot {/* Now in lowercase */}
                </Button>
              </Box>
            </Box>
          </Box>
        )}

        {addPlots && (
          <AddPlots
            setShowBtn={setShowBtn}
            setShowCard={setShowCard}
            setAddPlots={setAddPlots}
            userData={userData}
            setIsRender={setIsRender}

            // onClose={onClose}
          />
        )}
      </Box>

      {showCard && (
        <>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "flex-end",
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
                      {/* <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: 3,
                        }}
                      >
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

                         {displayCity && (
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
                          </FormControl>
                        )}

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
                            onChange={(event) =>
                              setSelectedCategory(event.target.value)
                            }
                            onClick={() => setDisplayCat(true)}
                          >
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

                         {displayCat && (
                          <FormControl size="small" fullWidth>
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
                            >
                              {subCategories.map((subcategory) => (
                                <MenuItem key={subcategory} value={subcategory}>
                                  {subcategory}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        )}
                      </Box> */}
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
                            onChange={(event) => {
                              setSelectedCategory(event.target.value);
                              setSelectedSubCategory(""); // Reset subcategory when category changes
                            }}
                            onClick={() => setDisplayCat(true)}
                          >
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
                            disabled={!selectedCategory} // Disable until a category is selected
                          >
                            {subCategories.map((subcategory) => (
                              <MenuItem key={subcategory} value={subcategory}>
                                {subcategory}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Box>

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
                          // onChange={(event) =>
                          //   setFilterStatus(event.target.value)
                          // }
                          onChange={handleSortStatus}
                        >
                          <MenuItem value="">All</MenuItem>
                          <MenuItem value="sold">Sold</MenuItem>
                          <MenuItem value="unsold">Unsold</MenuItem>
                        </Select>
                      </FormControl>

                      {/* Sort By Section */}
                      <Box sx={{ mt: 3 }}>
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
                          <Select value={sortBy} onChange={handleSort}>
                            <MenuItem value={""}>Default</MenuItem>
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
                          sx={{
                            backgroundImage: colors.button,
                            width: "100%",
                            borderRadius: 2,
                            fontFamily: fonts.poppins,
                            padding: "8px 20px",
                            fontSize: size.formLabel,
                            textTransform: "none",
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
            {plots.length === 0 && (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  animation: "fadeIn 0.5s ease-in-out",
                  height: "80vh",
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

            <Grid container sx={{ justifyContent: "flex-end", margin: "14px" }}>
              <Grid item>
                <Box
                  sx={{ display: "flex", flexDirection: "row", gap: 0.5 }}
                  onClick={handleClick("bottom-end")}
                >
                  <Tune
                    sx={{ color: colors.primary_dark, cursor: "pointer" }}
                  />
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

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 5,
              justifyContent: "center",
              margin: "14px",
            }}
          >
            {plots.map((plot, index) => (
              <Card
                key={index}
                sx={{
                  width: "30%",
                  borderRadius: "30px",
                  background: colors.background,
                  border: "1px solid rgba(128, 128, 128, 0.5)", // Light gray with transparency
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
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
                              padding: "14px",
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
                          padding: "14px",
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
                        padding: "14px",
                      }}
                    />
                  )}
                  {userData?.role === "Seller" && (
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
                      <Edit
                        sx={{
                          minWidth: 0,
                          padding: 0.5,
                          background: "white",
                          borderRadius: 2,
                          opacity: "90%",
                          cursor: "pointer", // Ensure it's clickable
                        }}
                        onClick={() => handleEditPlot(plot)}
                      />
                    </Box>
                  )}

                  {userData?.role === `Seller` && plot.isDisabled ? (
                    <Box
                      sx={{
                        position: "absolute", // Absolute positioning within a relative parent
                        zIndex: 1000, // Ensure it's above other elements
                        top: "35%", // Keep it at a fixed percentage from the top
                        left: "50%", // Center it horizontally
                        transform: "translateX(-50%)", // Correct centering
                        background: "red",
                        color: "white",
                        fontFamily: "Arial, sans-serif",
                        padding: "10px 30px",
                        fontWeight: "bold",
                        fontSize: "20px",
                        textTransform: "uppercase",
                        border: "3px solid white",
                        boxShadow: "5px 5px 100px rgba(0, 0, 0, 0.5)",
                        display: "inline-block",
                        whiteSpace: "nowrap", // Prevent text from wrapping
                      }}
                    >
                      Plot Disabled by Admin
                    </Box>
                  ) : null}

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
                    {isBuyer && plot?.isAvailable && (
                      <Button
                        onClick={() => {
                          handleWishlist(plot._id);
                          handleToast(
                            wishlist?.includes(plot._id)
                              ? "Removed from wishlist"
                              : "Added to wishlist"
                          );
                        }}
                        sx={{
                          minWidth: 0,
                          padding: 0.5,
                          background: "white",
                          borderRadius: 2,
                          opacity: "90%",
                        }}
                      >
                        {wishlist?.includes(plot._id) ? (
                          <Favorite sx={{ color: "#C91A1A" }} />
                        ) : (
                          <FavoriteBorder sx={{ color: "black" }} />
                        )}
                      </Button>
                    )}
                    <Snackbar
                      open={openToast}
                      autoHideDuration={3000} // Automatically hide after 3 seconds
                      onClose={() => setOpenToast(false)}
                      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                    >
                      <Alert
                        onClose={() => setOpenToast(false)}
                        severity="success"
                        sx={{ backgroundColor: "black", color: "white" }} // Change background color to green
                      >
                        {toastMessage}
                      </Alert>
                    </Snackbar>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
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

                    {isSeller ? (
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
                        sx={{
                          color: "black",
                          fontFamily: fonts.poppins,
                          fontSize: size.formLabel,
                        }}
                      />
                    ) : (
                      <Chip
                        size="small"
                        label={plot?.isAvailable ? "For Sale" : "Sold"}
                        sx={{
                          background: plot?.isAvailable
                            ? `${colors.primary_light}90`
                            : `${colors.text}90`,
                          color: colors.dark,
                          fontFamily: fonts.poppins,
                          // opacity:'50%'
                        }}
                      />
                    )}
                  </Box>



                  <Box
                    sx={{
                      marginBottom: 2,
                      marginTop: 2,
                      paddingInline: "14px",
                    }}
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
                      <SubdirectoryArrowRight sx={{ color: colors.dark }} />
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
                        fontWeight: 600,
                        fontSize: size.text,
                        color: colors.dark,
                      }}
                    >
                      Address:
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: size.formLabel,
                        fontFamily: fonts.poppins,
                        color: colors.dark,
                      }}
                    >
                      {plot.state || "Unknown State"},{" "}
                      {plot.taluka || "Unknown Taluka"}
                    </Typography>
                  </Box>
                </Box>


                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "baseline",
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
                          color: colors.dark,
                        }}
                      >
                        Area:
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: size.formLabel,
                          fontFamily: fonts.poppins,
                          color: colors.dark,
                        }}
                      >
                        {plot.area || "N/A"} {plot.areaUnit}
                      </Typography>
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontWeight: 600,
                        fontSize: size.title,
                        color: colors.primary_dark,
                      }}
                    >
                      ₹{plot.amount || "N/A"}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      fontWeight: 600,
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      // padding:'14px'
                    }}
                  >
                    {/* Conditional Rendering */}
                    {userData?.email == `${admin}` ? (
                      <FormControlLabel
                        control={
                          <Android12Switch
                            onChange={() =>
                              handleDisable(plot._id, !plot.isDisabled)
                            }
                            checked={!plot.isDisabled}
                          />
                        }
                        label={plot.isDisabled ? "Disabled" : "Enabled"}
                        sx={{
                          color: "black",
                          fontFamily: fonts.poppins,
                          fontSize: size.formLabel,
                        }}
                      />
                    ) : (
                      <>
                        {
                          userData?.role == "Seller" ? (
                            <>
                              <Box>
                                <Box sx={{ marginBottom: 1 }}>
                                  <Typography
                                    sx={{ fontFamily: fonts.poppins }}
                                  >
                                    Sponsored Hours Remaining:{" "}
                                    <strong>
                                      {plot.sponsoredHoursRemaining > 0
                                        ? plotTimers[plot._id] ||
                                          plot.sponsoredHoursRemaining
                                        : 0}{" "}
                                      Hours
                                    </strong>
                                  </Typography>
                                </Box>

                                <Box
                                  sx={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    justifyContent: "space-between", // Ensures space between items
                                    width: "100%", // Ensures full width usage
                                    maxWidth: "600px", // Prevents excessive stretching
                                    gap: 2, // Adds spacing
                                  }}
                                >
                                  {/* Left Side: Contact Number Box */}
                                  <Box
                                    sx={{
                                      backgroundColor: colors.primary_dark,
                                      borderRadius: 2,
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      padding: "8px 20px",
                                      boxShadow:
                                        "0px 4px 10px rgba(0, 0, 0, 0.3)",
                                      flexShrink: 0, // Prevents unnecessary stretching
                                      color: "white",
                                      fontFamily: fonts.poppins,
                                    }}
                                  >
                                    {plot.contactNumber}
                                  </Box>

                                  {/* Right Side: Sponsor Button */}
                                  <Button
                                    variant="contained"
                                    onClick={() =>
                                      handleAssignSponsoredHours(plot)
                                    }
                                    sx={{
                                      fontFamily: fonts.poppins,
                                      backgroundImage: colors.button,
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      textTransform: "none",
                                      gap: 0.5,
                                      borderRadius: 2,
                                      padding: "8px 20px",
                                    }}
                                  >
                                    Sponsor
                                    <Campaign sx={{ fontSize: 20 }} />
                                  </Button>
                                </Box>
                                <SponsoredHoursPopup
                                  open={openSponsoredHoursPopup}
                                  onClose={() =>
                                    setOpenSponsoredHoursPopup(false)
                                  }
                                  user={userData}
                                  plot={selectedPlot}
                                  onUpdateUser={handleUpdateUser}
                                />

                                <Modal
                                  open={openEditModal}
                                  onClose={handleCloseEditModal}
                                >
                                  <Box
                                    sx={{
                                      position: "absolute",
                                      top: "50%",
                                      left: "50%",
                                      transform: "translate(-50%, -50%)",
                                      width: "60%",
                                      background: colors.background3,
                                      border: "2px solid #000",
                                      boxShadow: 5,
                                    }}
                                  >
                                    <Box
                                      sx={{
                                        display: "flex",
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        marginBottom: 2,
                                      }}
                                    >
                                      <Typography
                                        sx={{ fontFamily: fonts.poppins }}
                                      >
                                        Created At :{" "}
                                        {new Date(
                                          plot.createdAt
                                        ).toLocaleString("en-US", {
                                          year: "numeric",
                                          month: "long",
                                          day: "numeric",
                                          hour: "numeric",
                                          minute: "numeric",
                                          hour12: true,
                                        })}
                                      </Typography>
                                      <Typography
                                        sx={{ fontFamily: fonts.poppins }}
                                      >
                                        Updated At :
                                        {new Date(
                                          plot.updatedAt
                                        ).toLocaleString("en-US", {
                                          year: "numeric",
                                          month: "long",
                                          day: "numeric",
                                          hour: "numeric",
                                          minute: "numeric",
                                          hour12: true,
                                        })}
                                      </Typography>
                                    </Box>

                                    <EditPlot
                                      plot={editPlot}
                                      onClose={handleCloseEditModal}
                                      onUpdate={handleUpdatePlot}
                                    />
                                  </Box>
                                </Modal>
                              </Box>
                            </>
                          ) : userData?.purchasedPlots?.some(
                              (purchasedPlot) =>
                                purchasedPlot.plotId === plot._id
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
                                  backgroundColor: colors.primary_light,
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
                                <Call
                                  sx={{ color: "white", fontSize: size.label }}
                                />
                                <Typography
                                  component="a"
                                  href={`tel:${plot.contactNumber}`}
                                  sx={{
                                    fontFamily: fonts.poppins,
                                    fontWeight: 600,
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
                                color: colors.light,
                              }}
                              onClick={() => handleGetContact(plot)}
                            >
                              <GetApp sx={{ fontSize: size.label }} /> Get
                              Contact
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
                                  fontSize: size.text,
                                  borderRadius: 2,
                                  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)", // Realistic depth
                                  fontFamily: fonts.poppins,
                                  textTransform: "none",
                                }}
                              >
                                Sold
                              </Box>
                            </Box>
                          )
                          //  (

                          //   <Button
                          //     variant="contained"
                          //     sx={{
                          //       backgroundImage: colors.button,
                          //       width: "100%",
                          //       borderRadius: 5,
                          //       fontFamily: fonts.poppins,
                          //     }}
                          //     onClick={() => handleGetContact(plot)}
                          //   >
                          //     Get Contact
                          //   </Button>
                          // )
                        }
                      </>
                    )}
                  </Box>
                </CardContent>
              </Card>
            ))}
            <Dialog
              open={openLogin}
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
                <SignUp onClose={handleClose} />{" "}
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
        </>
      )}
    </Box>
  );
};

export default ListPlots;
