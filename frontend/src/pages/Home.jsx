import React, { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Divider,
  IconButton,
  Paper,
  Card,
  CardContent,
  Typography,
  Chip,
  Rating,
  Modal,
  Dialog,
  DialogContent,
  Skeleton,
  useTheme,
  useMediaQuery,
  Fab,
  Tooltip,
  Backdrop,
} from "@mui/material";
import {
  Add,
  Call,
  Close,
  Email,
  Facebook,
  GetApp,
  Instagram,
  KeyboardArrowRight,
  LinkedIn,
  LocationOn,
  Phone,
  Star,
  SubdirectoryArrowRight,
  Twitter,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { fonts, colors, size } from "../ColorFont/color";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../CSS/styles.css";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { url } from "../ConstUrl/Url";
import Carousel from "react-material-ui-carousel";
import ContactPopup from "../components/ViewDetails";
import { useNavigate } from "react-router-dom";
import { useActivePage } from "@toolpad/core/useActivePage";
import SignUp from "../auth/SignUp";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { KrushiSetu } from "../constants/constant";
import AddPlots from "../components/AddPlots";

const testimonials = [
  {
    name: "Vallabh Ghatge",
    review:
      "This is very good and responsive among all this type agricultural online shopping sites",
  },
  {
    name: "John Doe",
    review: "Amazing service and fast delivery. Highly recommend!",
  },
  {
    name: "Jane Smith",
    review: "Quality products at reasonable prices. Love it!",
  },
  {
    name: "Raj Patel",
    review: "Very user-friendly and excellent customer support.",
  },
  {
    name: "Anita Sharma",
    review: "Best online store for agricultural products.",
  },
];

const labels = {
  0.5: "Useless",
  1: "Useless+",
  1.5: "Poor",
  2: "Poor+",
  2.5: "Ok",
  3: "Ok+",
  3.5: "Good",
  4: "Good+",
  4.5: "Excellent",
  5: "Excellent+",
};

const placeholders = ["new plots", "what you need...", "something new ?"];

const Home = ({
  role,
  userData,
  setUserData,
  handleListPlotPage,
  aboutUsPage,
  termsConditionPage,
  privacyPolicyPage,
  faqsPage,
  refundPolicyPage,
  shippingPolicyPage,
  cancellationPolicyPage,
}) => {
  // const searchInputRef = useRef(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const userId = userData?._id;
  const { t } = useTranslation();
  const [purchasedPlots, setPurchasedPlots] = useState(null);
  const [images, setImages] = useState([]);
  const [plots, setPlots] = useState([]);
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [openPopup, setOpenPopup] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isUpgradePopupOpen, setOpenUpgradePopup] = useState(false);
  const [open, setOpen] = useState(false);
  const value = 5;
  const [isBuyer, setIsBuyer] = useState(false);
  const [isSeller, setIsSeller] = useState(false);
  const [displaySponsored, setDisplaySponsored] = useState([]);
  const [isChange, setIsChange] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [showMoreBtn, setShowMoreBtn] = useState(false);
  const [showManageBtn, setShowManageBtn] = useState(false);
  const [highlightButton, setHighlightButton] = useState(true);
  const [addPlots, setAddPlots] = useState(false);
  const [showBtn, setShowBtn] = useState(true);
  const [showCard, setShowCard] = useState(true);
  const [isRender, setIsRender] = useState(false);
  const [isLoadingPlots, setIsLoadingPlots] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHighlightButton(false);
    }, 5000); // Highlight for 5 seconds (adjust as needed)

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (role === "Buyer") {
      setIsBuyer(true);
      setIsSeller(false);
      setShowMoreBtn(true);
    } else if (role === "Seller") {
      setIsSeller(true);
      setIsBuyer(false);
      setShowManageBtn(true);
      setShowMoreBtn(false);
    } else {
      setIsBuyer(true);
      setIsSeller(true);
      // setShowMoreBtn(true);
      setShowManageBtn(true);
    }
  }, [role]);

  const handleFindNowClick = () => {
    if (!userData) {
      handleOpen();
    } else {
      console.log("logged in");
      handleListPlotPage();
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prevIndex) => (prevIndex + 1) % placeholders.length);
    }, 1000); // Change placeholder every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const fetchSponsoredPlots = async () => {
    try {
      setIsLoadingPlots(true);
      const response = await fetch(`${url}/api/display-plots-home`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log(data); // Check the API response
      setDisplaySponsored(data);
    } catch (error) {
      console.error("Error fetching sponsored plots:", error);
    } finally {
      setIsLoadingPlots(false);
    }
  };

  const Settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  useEffect(() => {
    if (userData) {
      handleClose();
    }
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
    console.log("user data to test", userData);
    const plotId = plot?._id;

    if (!userData) {
      // alert("Please login to view plot details.");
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
  const handleClose = () => {
    setOpen(false);
  };
  useEffect(() => {
    fetch(`${url}/api/get-banner-images`).then((response) =>
      response.json().then((data) => setImages(data))
    );
  }, []);

  useEffect(() => {
    fetchSponsoredPlots();
  }, []);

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
  return (
    <>
      {isUpgradePopupOpen && (
        <UpgradePlanPopup onClose={() => setOpenUpgradePopup(false)} />
      )}
      {!addPlots && (
        <Box sx={{ background: colors.background3 }}>
          {/* Banner section */}
          <Box sx={{ position: "relative", paddingTop: "14px" }}>
            {images.length === 0 ? (
              <Skeleton
                variant="rectangular"
                width="100%"
                height={isMobile ? 150 : 200}
                sx={{ borderRadius: "10px" }}
              />
            ) : (
              <Box sx={{ position: "relative" }}>
                {/* Carousel with proper z-index layering */}
                <Carousel
                  autoPlay={true}
                  interval={3000}
                  timeout={1000}
                  animation="slide"
                  indicators={false}
                  navButtonsAlwaysVisible
                  swipe={true}
                  cycleNavigation={true}
                  navButtonsProps={{
                    style: {
                      backgroundColor: colors.background_light,
                      opacity: "70%",
                      color: colors.primary_dark,
                      padding: isMobile ? 0.5 : 5,
                      zIndex: 3, // Ensure buttons are above overlay
                    },
                  }}
                >
                  {images.map((image, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        position: "relative",
                        height: isMobile ? "220px" : "520px",
                      }}
                    >
                      {/* Semi-transparent image overlay */}
                      <Box
                        sx={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          backgroundColor: "rgba(0,0,0,0.3)", // Dark overlay
                          zIndex: 1,
                        }}
                      />

                      {/* Original image */}
                      <img
                        src={`${url}/${image.url}`}
                        alt={image.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          position: "relative",
                          zIndex: 0,
                        }}
                      />
                    </Box>
                  ))}
                </Carousel>

                {/* Text overlay - positioned to not interfere with nav buttons */}
                <Box
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "80%",
                    zIndex: 2, // Above overlay but below nav buttons
                    pointerEvents: "none", // Allows clicks to pass through to carousel
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    <Typography
                      sx={{
                        color: "white",
                        fontSize: isMobile ? "1.5rem" : "3rem",
                        fontWeight: 700,
                        textAlign: "center",
                        textShadow: "2px 2px 4px rgba(0, 0, 0, 0.8)",
                        fontFamily: fonts.poppins,
                        lineHeight: 1.2,
                        mb: 2,
                      }}
                    >
                      {t("home-title")}
                    </Typography>
                  </motion.div>
                </Box>
              </Box>
            )}
          </Box>
          

          <>
            {/* Sponsored Card section */}
            <Box sx={{ margin: "14px" }}>
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 5,
                  justifyContent: "center",
                  margin: "14px",
                  marginTop: 10,
                }}
              >
                {console.log(
                  "isMobile:",
                  isMobile,
                  "displaySponsored.length:",
                  displaySponsored.length
                )}
                {isLoadingPlots || displaySponsored.length === 0 ? (
                  // Skeleton loading state
                  isMobile ? (
                    // Mobile skeleton slider
                    <Box sx={{ width: "100%" }}>
                      <Slider
                        sx={{
                          width: "100%",
                          "& .slick-slide": {
                            padding: "0 10px",
                          },
                          "& .slick-dots": {
                            bottom: "-30px",
                          },
                        }}
                        dots={true}
                        infinite={true}
                        speed={500}
                        slidesToShow={1}
                        slidesToScroll={1}
                        adaptiveHeight={true}
                        arrows={false}
                      >
                        {Array.from({ length: 3 }).map((_, index) => (
                          <div key={index}>
                            <Card
                              sx={{
                                width: "100%",
                                borderRadius: "20px",
                                border: "1px solid rgba(128, 128, 128, 0.5)",
                                background: colors.background,
                                marginBottom: "40px", // Add space for dots
                              }}
                            >
                              {/* Image skeleton */}
                              <Skeleton
                                variant="rectangular"
                                width="100%"
                                height={180}
                                sx={{
                                  borderRadius: "20px 20px 0 0",
                                  margin: "10px",
                                  marginBottom: "10px",
                                }}
                              />

                              {/* Date and status skeleton */}
                              <Box
                                sx={{
                                  paddingInline: "10px",
                                  marginBottom: "10px",
                                }}
                              >
                                <Box
                                  sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    marginBottom: "5px",
                                  }}
                                >
                                  <Skeleton
                                    variant="text"
                                    width="40%"
                                    height={16}
                                  />
                                  <Skeleton
                                    variant="rectangular"
                                    width={60}
                                    height={24}
                                    sx={{ borderRadius: 2 }}
                                  />
                                </Box>
                              </Box>

                              {/* Category skeleton */}
                              <Box
                                sx={{
                                  paddingInline: "10px",
                                  marginBottom: "10px",
                                }}
                              >
                                <Skeleton
                                  variant="text"
                                  width="70%"
                                  height={18}
                                />
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    marginTop: "5px",
                                  }}
                                >
                                  <Skeleton
                                    variant="circular"
                                    width={16}
                                    height={16}
                                  />
                                  <Skeleton
                                    variant="text"
                                    width="50%"
                                    height={16}
                                    sx={{ marginLeft: 1 }}
                                  />
                                </Box>
                              </Box>

                              {/* Address skeleton */}
                              <Box
                                sx={{
                                  paddingInline: "10px",
                                  marginBottom: "10px",
                                }}
                              >
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "baseline",
                                    gap: 1,
                                  }}
                                >
                                  <Skeleton
                                    variant="text"
                                    width="15%"
                                    height={14}
                                  />
                                  <Skeleton
                                    variant="text"
                                    width="60%"
                                    height={14}
                                  />
                                </Box>
                              </Box>

                              {/* Price and area skeleton */}
                              <Box
                                sx={{
                                  paddingInline: "10px",
                                  marginBottom: "10px",
                                }}
                              >
                                <Box
                                  sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    marginBottom: "5px",
                                  }}
                                >
                                  <Box
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 1,
                                    }}
                                  >
                                    <Skeleton
                                      variant="text"
                                      width="15%"
                                      height={14}
                                    />
                                    <Skeleton
                                      variant="text"
                                      width="25%"
                                      height={14}
                                    />
                                  </Box>
                                  <Skeleton
                                    variant="text"
                                    width="30%"
                                    height={20}
                                  />
                                </Box>
                              </Box>

                              {/* Button skeleton */}
                              <Box
                                sx={{
                                  paddingInline: "10px",
                                  paddingBottom: "15px",
                                }}
                              >
                                <Skeleton
                                  variant="rectangular"
                                  width="100%"
                                  height={36}
                                  sx={{ borderRadius: 2 }}
                                />
                              </Box>
                            </Card>
                          </div>
                        ))}
                      </Slider>
                    </Box>
                  ) : (
                    // Desktop skeleton grid
                    Array.from({ length: 3 }).map((_, index) => (
                      <Card
                        key={index}
                        sx={{
                          width: "30%",
                          borderRadius: "30px",
                          background: colors.background,
                          border: "1px solid rgba(128, 128, 128, 0.5)",
                        }}
                      >
                        <Skeleton
                          variant="rectangular"
                          width="100%"
                          height={200}
                          sx={{ borderRadius: "30px", margin: "14px" }}
                        />
                        <CardContent>
                          <Skeleton variant="text" width="60%" height={30} />
                          <Skeleton variant="text" width="40%" height={20} />
                          <Skeleton variant="text" width="50%" height={20} />
                          <Skeleton variant="text" width="70%" height={20} />
                          <Skeleton
                            variant="rectangular"
                            width="100%"
                            height={40}
                            sx={{ borderRadius: 2, marginTop: 2 }}
                          />
                        </CardContent>
                      </Card>
                    ))
                  )
                ) : isMobile ? (
                  // Mobile view - Slider for actual cards
                  <Box sx={{ width: "90%" }}>
                    <Slider
                      sx={{
                        width: "100%",
                        "& .slick-slide": {
                          padding: "0 10px",
                        },
                        "& .slick-dots": {
                          bottom: "-30px",
                        },
                      }}
                      dots={true}
                      infinite={true}
                      speed={500}
                      slidesToShow={1}
                      slidesToScroll={1}
                      arrows={false}
                      adaptiveHeight={true}
                    >
                      {displaySponsored.slice(0, 3).map((plot, index) => (
                        <Box
                          key={index}
                          sx={{ padding: "0 5px", marginBottom: "40px" }}
                        >
                          <Card
                            sx={{
                              width: "100%",
                              borderRadius: "20px",
                              background: colors.background,
                              border: "1px solid rgba(128, 128, 128, 0.5)",
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "space-between",
                            }}
                          >
                            <Box sx={{ position: "relative" }}>
                              {Array.isArray(plot.photos) &&
                              plot.photos.length > 0 ? (
                                plot.photos.length > 1 ? (
                                  <Carousel
                                    autoPlay={false}
                                    indicators={false}
                                    navButtonsAlwaysVisible
                                    navButtonsProps={{
                                      style: {
                                        backgroundColor:
                                          colors.background_light,
                                        opacity: "50%",
                                        color: colors.primary_dark,
                                        padding: 5,
                                        marginInline: 10,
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
                                          height: "180px",
                                          objectFit: "cover",
                                          borderRadius: "20px",
                                          padding: "10px",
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
                                      height: "180px",
                                      objectFit: "cover",
                                      borderRadius: "20px",
                                      padding: "10px",
                                    }}
                                  />
                                )
                              ) : (
                                <img
                                  src="default/default.png"
                                  alt="Default Placeholder"
                                  style={{
                                    width: "100%",
                                    height: "180px",
                                    objectFit: "cover",
                                    borderRadius: "20px",
                                    padding: "10px",
                                  }}
                                />
                              )}

                              {plot.sponsoredHoursRemaining > 0 && (
                                <Box
                                  sx={{
                                    position: "absolute",
                                    zIndex: 10,
                                    top: 70,
                                    left: -20,
                                    background:
                                      "linear-gradient(to left,#FFD700,#FFD700)",
                                    fontFamily: fonts.poppins,
                                    color: "black",
                                    padding: "4px 30px",
                                    transform: "rotate(-45deg)",
                                    transformOrigin: "0 0",
                                    fontWeight: "bold",
                                    fontSize: "10px",
                                  }}
                                >
                                  SPONSORED
                                </Box>
                              )}

                              <Box
                                sx={{
                                  display: "flex",
                                  flexDirection: "row",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  paddingInline: "10px",
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontFamily: fonts.poppins,
                                    fontSize: "12px",
                                    color: colors.dark,
                                  }}
                                >
                                  {new Date(plot.createdAt).toLocaleString(
                                    "en-US",
                                    {
                                      year: "numeric",
                                      month: "long",
                                      day: "numeric",
                                    }
                                  )}
                                </Typography>
                                <Chip
                                  size="small"
                                  label={
                                    plot.isAvailable ? t("forSale") : t("sold")
                                  }
                                  sx={{
                                    background: plot.isAvailable
                                      ? `${colors.primary_light}90`
                                      : `${colors.text}90`,
                                    color: "black",
                                    fontFamily: fonts.poppins,
                                    borderRadius: 2,
                                    fontSize: "10px",
                                  }}
                                />
                              </Box>

                              <Box
                                sx={{
                                  marginBottom: 1,
                                  marginTop: 1,
                                  paddingInline: "10px",
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontWeight: 500,
                                    fontFamily: fonts.poppins,
                                    fontSize: "14px",
                                    color: colors.dark,
                                  }}
                                >
                                  {plot.category.map((category, i) => {
                                    return (
                                      <>
                                        {category}
                                        {i < plot.category.length - 1 &&
                                          ", "}{" "}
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
                                  <SubdirectoryArrowRight
                                    sx={{ color: colors.dark }}
                                  />
                                  <Typography
                                    sx={{
                                      fontFamily: fonts.poppins,
                                      fontSize: "13px",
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
                                  paddingInline: "10px",
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontFamily: fonts.poppins,
                                    fontWeight: 600,
                                    fontSize: "12px",
                                    color: colors.dark,
                                  }}
                                >
                                  {t("address")}:
                                </Typography>
                                <Typography
                                  sx={{
                                    fontSize: "12px",
                                    fontFamily: fonts.poppins,
                                    color: colors.dark,
                                  }}
                                >
                                  {plot.state || "Unknown State"},{" "}
                                  {plot.taluka || "Unknown Taluka"}
                                </Typography>
                              </Box>
                            </Box>

                            <Box>
                              <CardContent sx={{ padding: "10px" }}>
                                <Box
                                  sx={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "baseline",
                                    justifyContent: "space-between",
                                    marginBottom: 1,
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
                                        fontSize: "12px",
                                        color: colors.dark,
                                      }}
                                    >
                                      {t("area")}:
                                    </Typography>
                                    <Typography
                                      sx={{
                                        fontSize: "12px",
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
                                      fontSize: "16px",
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
                                        padding: "6px 10px",
                                        fontSize: "12px",
                                        textTransform: "none",
                                        color: colors.light,
                                      }}
                                    >
                                      <VisibilityOff
                                        sx={{ fontSize: "12px" }}
                                      />{" "}
                                      You can't view the contact
                                    </Button>
                                  ) : userData?.purchasedPlots?.some(
                                      (purchasedPlot) =>
                                        purchasedPlot.plotId === plot._id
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
                                          padding: "6px 10px",
                                          width: "100%",
                                          maxWidth: "500px",
                                          boxShadow:
                                            "0px 4px 10px rgba(0, 0, 0, 0.3)",
                                        }}
                                      >
                                        <Call
                                          sx={{
                                            color: "white",
                                            fontSize: "14px",
                                          }}
                                        />
                                        <Typography
                                          component="a"
                                          href={`tel:${plot.contactNumber}`}
                                          sx={{
                                            fontFamily: fonts.poppins,
                                            fontWeight: 600,
                                            fontSize: "12px",
                                            color: "white",
                                            textDecoration: "none",
                                            cursor: "pointer",
                                          }}
                                        >
                                          {plot.contactNumber ||
                                            "No phone number"}
                                        </Typography>
                                      </Box>
                                    </Box>
                                  ) : (
                                    <Button
                                      variant="contained"
                                      sx={{
                                        backgroundImage: colors.button,
                                        width: "100%",
                                        borderRadius: 2,
                                        fontFamily: fonts.poppins,
                                        padding: "6px 10px",
                                        fontSize: "12px",
                                        textTransform: "none",
                                        color: colors.light,
                                      }}
                                      onClick={() => handleGetContact(plot)}
                                    >
                                      <GetApp sx={{ fontSize: "12px" }} />
                                      {t("getContact")}
                                    </Button>
                                  )}
                                </Box>
                              </CardContent>
                            </Box>
                          </Card>
                        </Box>
                      ))}
                    </Slider>
                  </Box>
                ) : (
                  displaySponsored.slice(0, 3).map((plot, index) => (
                    <Card
                      key={index}
                      sx={{
                        width: "30%",
                        borderRadius: "30px",
                        background: colors.background,
                        border: "1px solid rgba(128, 128, 128, 0.5)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <Box sx={{ position: "relative" }}>
                        {Array.isArray(plot.photos) &&
                        plot.photos.length > 0 ? (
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
                                    height: "250px",
                                    objectFit: "cover",
                                    borderRadius: "30px",
                                    padding: "12px",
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
                                height: "250px",
                                objectFit: "cover",
                                borderRadius: "30px",
                                padding: "12px",
                              }}
                            />
                          )
                        ) : (
                          <img
                            src="default/default.png"
                            alt="Default Placeholder"
                            style={{
                              width: "100%",
                              height: "250px",
                              objectFit: "cover",
                              borderRadius: "30px",
                              padding: "12px",
                            }}
                          />
                        )}

                        {plot.sponsoredHoursRemaining > 0 && (
                          <Box
                            sx={{
                              position: "absolute",
                              zIndex: 10,
                              top: 80,
                              left: -25,
                              background:
                                "linear-gradient(to left,#FFD700,#FFD700)",
                              fontFamily: fonts.poppins,
                              color: "black",
                              padding: "5px 40px",
                              transform: "rotate(-45deg)",
                              transformOrigin: "0 0",
                              fontWeight: "bold",
                              fontSize: "12px",
                            }}
                          >
                            SPONSORED
                          </Box>
                        )}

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
                            {new Date(plot.createdAt).toLocaleString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </Typography>
                          <Chip
                            size="small"
                            label={plot.isAvailable ? t("forSale") : t("sold")}
                            sx={{
                              background: plot.isAvailable
                                ? `${colors.primary_dark}90`
                                : `${colors.text}90`,
                              color: "black",
                              fontFamily: fonts.poppins,
                              borderRadius: 2,
                            }}
                          />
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
                            <SubdirectoryArrowRight
                              sx={{ color: colors.dark }}
                            />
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
                            {t("address")}:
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

                      <Box>
                        <CardContent>
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "row",
                              alignItems: "baseline",
                              justifyContent: "space-between",
                              marginBottom: 2,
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
                                {t("area")}:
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
                                  padding: "8px 20px",
                                  fontSize: size.formLabel,
                                  textTransform: "none",
                                  color: colors.light,
                                }}
                              >
                                <VisibilityOff sx={{ fontSize: size.label }} />{" "}
                                You can't view the contact
                              </Button>
                            ) : userData?.purchasedPlots?.some(
                                (purchasedPlot) =>
                                  purchasedPlot.plotId === plot._id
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
                                    padding: "8px 20px",
                                    width: "100%",
                                    maxWidth: "500px",
                                    boxShadow:
                                      "0px 4px 10px rgba(0, 0, 0, 0.3)",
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
                                      textDecoration: "none",
                                      cursor: "pointer",
                                    }}
                                  >
                                    {plot.contactNumber || "No phone number"}
                                  </Typography>
                                </Box>
                              </Box>
                            ) : (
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
                                  color: colors.light,
                                }}
                                onClick={() => handleGetContact(plot)}
                              >
                                <GetApp sx={{ fontSize: size.label }} />
                                {t("getContact")}
                              </Button>
                            )}
                          </Box>
                        </CardContent>
                      </Box>
                    </Card>
                  ))
                )}

                {showMoreBtn && (
                  <Box
                    sx={{
                      width: "100%", // Ensures full width
                      display: "flex",
                      justifyContent: "flex-end", // Forces child to the end
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      onClick={handleFindNowClick}
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: isMobile ? 14 : size.formLabel,
                        color: colors.primary_dark,
                        cursor: "pointer",
                        "&:hover": { opacity: 0.9 },
                      }}
                    >
                      {t("viewMore")}
                    </Typography>
                    <KeyboardArrowRight sx={{ color: colors.primary_dark }} />
                  </Box>
                )}

                {showManageBtn && (
                  <Box
                    sx={{
                      width: "100%", // Ensures full width
                      display: "flex",
                      justifyContent: "flex-end", // Forces child to the end
                      alignItems: "center",
                      cursor: "pointer",
                      "&:hover": { opacity: 0.9 },
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: isMobile ? 14 : size.formLabel,
                        textTransform: "none",
                        color: colors.primary_dark,
                      }}
                      onClick={handleFindNowClick}
                    >
                      {t("viewMore")}
                    </Typography>
                    <KeyboardArrowRight sx={{ color: colors.primary_dark }} />
                  </Box>
                )}

                {showManageBtn && userData && (
                  <Tooltip title="Add Plot" arrow placement="top">
                    <Fab
                      onClick={() => {
                        setAddPlots(true);
                      }}
                      aria-label="add"
                      size="small"
                      sx={{
                        position: "fixed",
                        bottom: 110,
                        right: 40,
                        zIndex: 1000,
                        boxShadow: highlightButton
                          ? `0 0 20px 10px ${colors.primary_dark}`
                          : 6,
                        backgroundColor: colors.primary_dark,
                        color: colors.light,
                        transform: highlightButton ? "scale(1.2)" : "scale(1)",
                        transition: "all 0.5s ease",
                        animation: highlightButton
                          ? "pulse 1.5s infinite, glow 2s infinite"
                          : "none",
                        border: highlightButton
                          ? `3px solid ${colors.light}`
                          : "none",
                        "&:hover": {
                          backgroundColor: colors.primary_dark,
                        },
                      }}
                    >
                      <Add />
                    </Fab>
                  </Tooltip>
                )}

                <>
                  {/* Semi-transparent overlay to dim the rest of the page */}
                  {/* <Backdrop
        open={highlightButton}
        sx={{
          backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dark overlay
          zIndex: 1999, // Just below the FAB
          pointerEvents: 'none', // Allows clicking through
        }}
      /> */}

                  {/* Floating Action Button (FAB) */}
                  {showManageBtn && (
                    <Tooltip title="Manage Your Plots" arrow placement="top">
                      <Fab
                        aria-label="add"
                        onClick={handleFindNowClick}
                        sx={{
                          position: "fixed",
                          bottom: 32,
                          right: 32,
                          zIndex: 2000,
                          boxShadow: highlightButton
                            ? `0 0 20px 10px ${colors.primary_dark}`
                            : 6,
                          backgroundColor: colors.primary_dark,
                          color: colors.light,
                          transform: highlightButton
                            ? "scale(1.2)"
                            : "scale(1)",
                          transition: "all 0.5s ease",
                          animation: highlightButton
                            ? "pulse 1.5s infinite, glow 2s infinite"
                            : "none",
                          border: highlightButton
                            ? `3px solid ${colors.light}`
                            : "none",
                          "&:hover": {
                            backgroundColor: colors.primary_dark,
                          },
                        }}
                      >
                        <Visibility />
                      </Fab>
                    </Tooltip>
                  )}

                  {/* Add CSS Keyframes for animations */}
                  <style>
                    {`
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.25); }
            100% { transform: scale(1.2); }
          }
          @keyframes glow {
            0% { box-shadow: 0 0 10px 5px ${colors.primary_dark}; }
            50% { box-shadow: 0 0 20px 10px ${colors.primary_dark}; }
            100% { box-shadow: 0 0 10px 5px ${colors.primary_dark}; }
          }
        `}
                  </style>
                </>

                <>
                  {/* Semi-transparent overlay to dim the rest of the page */}
                  {/* <Backdrop
        open={highlightButton}  
        sx={{
          backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dark overlay
          zIndex: 1999, // Just below the FAB
          pointerEvents: 'none', // Allows clicking through
        }}
      /> */}

                  {/* Floating Action Button (FAB) */}
                  {showMoreBtn && userData?.role === "Buyer" && (
                    <Tooltip title="View Plots" arrow>
                      <Fab
                        aria-label="add"
                        onClick={handleFindNowClick}
                        sx={{
                          position: "fixed",
                          bottom: 32,
                          right: 32,
                          zIndex: 2000,
                          boxShadow: highlightButton
                            ? `0 0 20px 10px ${colors.primary_dark}`
                            : 6,
                          backgroundColor: colors.primary_dark,
                          color: colors.light,
                          transform: highlightButton
                            ? "scale(1.2)"
                            : "scale(1)",
                          transition: "all 0.5s ease",
                          animation: highlightButton
                            ? "pulse 1.5s infinite, glow 2s infinite"
                            : "none",
                          border: highlightButton
                            ? `3px solid ${colors.light}`
                            : "none",
                          "&:hover": {
                            backgroundColor: colors.primary_dark,
                          },
                        }}
                      >
                        <Visibility />
                      </Fab>
                    </Tooltip>
                  )}

                  {/* Add CSS Keyframes for animations */}
                  <style>
                    {`
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.25); }
            100% { transform: scale(1.2); }
          }
          @keyframes glow {
            0% { box-shadow: 0 0 10px 5px ${colors.primary_dark}; }
            50% { box-shadow: 0 0 20px 10px ${colors.primary_dark}; }
            100% { box-shadow: 0 0 10px 5px ${colors.primary_dark}; }
          }
        `}
                  </style>
                </>

                {/* Keep your Dialog and ContactPopup components here */}
                <Dialog
                  open={openLogin}
                  onClose={handleCloseLogin}
                  fullWidth
                  maxWidth={false}
                  PaperProps={{
                    sx: {
                      width: { xs: "90%", sm: "70%", md: "50%" },
                      maxWidth: "600px",
                      height: "auto",
                      maxHeight: "90vh",
                      margin: "auto",
                      overflow: "auto",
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
                    <img
                      src={`${KrushiSetu}`}
                      alt="logo"
                      style={{ width: 200 }}
                    />
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontWeight: 600,
                        fontSize: 30,
                        color: colors.primary_dark,
                      }}
                    >
                      {t("t&cWelcome")}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.subtitle,
                      }}
                    >
                      {t("home-title")}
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
            </Box>

            <Divider sx={{ marginBottom: 5, color: colors.dark }} />

            {/* Key suppot service section */}
            <Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: 30,
                    fontWeight: 600,
                    color: colors.primary_dark,
                    textAlign: "center",
                  }}
                >
                  {t("home-title1")}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: isMobile
                    ? "repeat(2, 1fr)"
                    : "repeat(6, 1fr)",
                  alignItems: "center",
                  justifyContent: "center", // Ensures proper alignment
                  margin: isMobile ? 2 : 5,
                  gap: isMobile ? 3 : 4, // Adjust spacing
                }}
              >
                {[
                  { img: "transport.png", label: t("service1") },
                  { img: "pallet.png", label: t("service2") },
                  { img: "labourer.png", label: t("service3") },
                  { img: "market.png", label: t("service4") },
                  { img: "traning.png", label: t("service5") },
                  { img: "harrow.png", label: t("service6") },
                ].map((service, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center", // Ensure everything is centered
                      textAlign: "center",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: "100%", // Ensure images align properly
                        marginBottom: 2,
                      }}
                    >
                      <img
                        src={service.img}
                        alt={service.label}
                        style={{ width: 80, height: 80, objectFit: "contain" }} // Prevents distortion
                      />
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.formLabel,
                        color: colors.dark,
                      }}
                    >
                      {service.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            <Divider sx={{ color: colors.dark }} />

            {/* why use krushisetu section */}
            <Box>
              {/* Title */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: 5,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: 30,
                    color: colors.primary_dark,
                    fontWeight: 600,
                    textAlign: "center",
                  }}
                >
                  {t("home-title2")}
                </Typography>
              </Box>

              {/* Content */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: isMobile
                    ? "repeat(1, 1fr)"
                    : "repeat(4, 1fr)",
                  alignItems: "center",
                  margin: isMobile ? 3 : 7,
                  gap: isMobile ? 4 : 5,
                }}
              >
                {[
                  {
                    img: "block.jpg",
                    title: t("reason1"),
                    desc: t("desc1"),
                  },
                  {
                    img: "list.jpg",
                    title: t("reason2"),
                    desc: t("desc2"),
                  },
                  {
                    img: "field.jpg",
                    title: t("reason3"),
                    desc: t("desc3"),
                  },
                  {
                    img: "agreement.jpg",
                    title: t("reason4"),
                    desc: t("desc4"),
                  },
                ].map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                    }}
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      style={{
                        height: 100,
                        width: 100,
                        marginBottom: 10,
                      }}
                    />
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.subtitle,
                        color: colors.primary_dark,
                        fontWeight: 500,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        textAlign: "center",
                        fontFamily: fonts.poppins,
                        fontSize: size.formLabel,
                        color: colors.dark,
                      }}
                    >
                      {item.desc}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
            <Divider sx={{ color: colors.dark }} />

            {/* We make different section */}
            <Box>
              {/* Title */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: 30,
                    color: colors.primary_dark,
                    fontWeight: 600,
                    marginTop: 5,
                    textAlign: "center",
                  }}
                >
                  {t("home-title3")}
                </Typography>
              </Box>

              {/* Content */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: isMobile
                    ? "repeat(1, 1fr)"
                    : "repeat(3, 1fr)",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: isMobile ? 3 : 7,
                  gap: isMobile ? 5 : 7,
                  textAlign: "center",
                }}
              >
                {[
                  {
                    count: 1000000,
                    prefix: "₹",
                    suffix: "",
                    label: t("count1Desc"),
                  },
                  {
                    count: 100,
                    suffix: "+",
                    label: t("count2Desc"),
                  },
                  {
                    count: 50,
                    suffix: "+",
                    label: t("count3Desc"),
                  },
                ].map((item, index) => (
                  <Box key={index}>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: 40,
                        color: colors.primary_dark,
                        fontWeight: 600,
                      }}
                    >
                      <CountUp
                        start={0}
                        end={item.count}
                        duration={3}
                        separator=","
                        prefix={item.prefix || ""}
                        suffix={item.suffix || ""}
                      />
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.label,
                        color: colors.dark,
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* our customers love us section */}
            <Box sx={{ background: colors.background_light, padding: 5 }}>
              <Box sx={{ textAlign: "center", marginBottom: 3 }}>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontWeight: 600,
                    fontSize: 30,
                    color: colors.primary_dark,
                  }}
                >
                  {t("home-title4")}
                </Typography>
              </Box>
              <Slider {...Settings}>
                {testimonials.map((testimonial, index) => (
                  <Box
                    key={index}
                    sx={{
                      padding: 2,
                      gap: 6,
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                      marginBottom: 2,
                    }}
                  >
                    <Paper
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        padding: 3,
                        borderRadius: 5,
                        boxShadow: "0px 13px 10px rgba(0, 0, 0,0.1)",
                        textAlign: "center",
                        height: "250px",
                      }}
                      className="card"
                    >
                      <Box sx={{ display: "flex", gap: 0.5, marginBottom: 1 }}>
                        {[...Array(1)].map((_, i) => (
                          <Box
                            sx={{
                              width: 200,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Rating
                              name="text-feedback"
                              value={value}
                              readOnly
                              precision={0.5}
                              emptyIcon={
                                <Star
                                  style={{ opacity: 0.55 }}
                                  fontSize="inherit"
                                />
                              }
                            />
                            {/* <Box sx={{ ml: 2 }}>{labels[value]}</Box> */}
                          </Box>
                        ))}
                      </Box>
                      <Avatar sx={{ width: 60, height: 60, marginBottom: 2 }} />
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontSize: 18,
                          color: colors.primary_dark,
                          fontFamily: fonts.poppins,
                          marginBottom: 2,
                        }}
                      >
                        {testimonial.name}
                      </Typography>
                      <Typography
                        sx={{ fontSize: 14, fontFamily: fonts.poppins }}
                      >
                        "{testimonial.review}"
                      </Typography>
                    </Paper>
                  </Box>
                ))}
              </Slider>
            </Box>

            {/*   download app section */}
            <Box
              sx={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row", // ✅ Column on mobile, Row on desktop
                alignItems: "center",
                justifyContent: "center",
                padding: isMobile ? 5 : 10,
                gap: isMobile ? 5 : 15,
                textAlign: isMobile ? "center" : "left",
              }}
            >
              {/* Image Box */}
              <Box>
                <img
                  src="iphone.jpg"
                  alt="Mobile App"
                  style={{
                    width: isMobile ? 250 : 400,
                    height: isMobile ? 250 : 400,
                  }}
                />
              </Box>

              {/* Text Box - Ensures vertical centering in desktop view */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center", // ✅ Vertically align text with image
                  maxWidth: 400, // ✅ Ensures text doesn't stretch too wide
                }}
              >
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: isMobile ? 22 : size.title,
                    fontWeight: 600,
                    color: colors.primary_dark,
                    marginBottom: 3,
                  }}
                >
                  {t("app1")}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: isMobile ? 16 : size.subtitle,
                    color: colors.dark,
                    marginBottom: 1,
                  }}
                >
                  {t("app2")}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: isMobile ? 14 : size.formLabel,
                    marginBottom: 3,
                    color: colors.dark,
                  }}
                >
                  {t("app3")}
                </Typography>

                {/* Play Store Image */}
                <Box>
                  <img
                    src="googleplay.png"
                    alt="Download App"
                    style={{
                      width: isMobile ? 150 : 200,
                      height: isMobile ? 75 : 100,
                    }}
                  />
                </Box>
              </Box>
            </Box>

            {/* find plots and post plots section */}
            <Box
              sx={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row", // ✅ Stack on mobile
                alignItems: "center",
                justifyContent: "center",
                background: colors.background_light,
                padding: 5,
                marginBottom: 4,
                gap: isMobile ? 5 : 40, // ✅ Adjust spacing
                textAlign: "center",
              }}
            >
              {/* Buyer Section */}
              {isBuyer && (
                <Box sx={{ width: isMobile ? "100%" : "auto" }}>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: isMobile ? 20 : size.label,
                      color: colors.primary_dark,
                      fontWeight: 600,
                      marginBottom: 1,
                    }}
                  >
                    {t("findPlots")}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: isMobile ? 14 : size.formLabel,
                      color: colors.dark,
                      marginBottom: 2,
                    }}
                  >
                    {t("plotsDesc1")}
                  </Typography>
                  <Box sx={{ display: "flex", justifyContent: "center" }}>
                    <Button
                      variant="contained"
                      sx={{
                        fontFamily: fonts.poppins,
                        backgroundImage: colors.button,
                        padding: "8px 20px",
                        fontSize: isMobile ? 14 : size.formLabel,
                        borderRadius: 2,
                        textTransform: "none",
                        color: colors.light,
                      }}
                      onClick={handleFindNowClick}
                    >
                      {t("findNow")}
                    </Button>
                  </Box>
                </Box>
              )}

              {/* Seller Section */}
              {isSeller && (
                <Box sx={{ width: isMobile ? "100%" : "auto" }}>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: isMobile ? 20 : size.label,
                      color: colors.primary_dark,
                      fontWeight: 600,
                      marginBottom: 1,
                    }}
                  >
                    {t("listYourPlot")}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: isMobile ? 14 : size.formLabel,
                      color: colors.dark,
                      marginBottom: 2,
                    }}
                  >
                    {t("plotsDesc2")}
                  </Typography>
                  <Box sx={{ display: "flex", justifyContent: "center" }}>
                    <Button
                      variant="contained"
                      sx={{
                        fontFamily: fonts.poppins,
                        backgroundImage: colors.button,
                        padding: "8px 20px",
                        fontSize: isMobile ? 14 : size.formLabel,
                        borderRadius: 2,
                        textTransform: "none",
                        color: colors.light,
                      }}
                      onClick={handleFindNowClick}
                    >
                      {t("freePosting")}
                    </Button>
                  </Box>
                </Box>
              )}
            </Box>

            {/* Footer with background */}
            <Box
              sx={{
                background: colors.background3,
                padding: { xs: 3, md: 5 },
                marginTop: 5,
                boxShadow: "0 -4px 20px rgba(0,0,0,0.1)",
              }}
            >
              {/* Main footer content container */}
              <Box
                sx={{
                  maxWidth: 1200,
                  margin: "0 auto",
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  gap: { xs: 5, md: 15 },
                  alignItems: { xs: "center", md: "flex-start" },
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                {/* Logo and company info section */}
                <Box
                  sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    alignItems: { xs: "center", md: "flex-start" },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <img
                      src={`${KrushiSetu}`}
                      alt="Company Logo"
                      style={{
                        width: 240,
                        objectFit: "contain",
                      }}
                    />
                  </Box>
                  <Typography
                    sx={{
                      opacity: 0.8,
                      fontSize: 14,
                      fontFamily: fonts.poppins,
                      maxWidth: 300,
                      mx: { xs: "auto", md: 0 },
                    }}
                  >
                    {t("home-title") ||
                      "Making agriculture smarter and more efficient"}
                  </Typography>

                  <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
                    {[
                      {
                        name: "facebook",
                        icon: (
                          <Facebook sx={{ fontSize: 40, color: colors.dark }} />
                        ),
                        url: "#",
                      },
                      {
                        name: "instagram",
                        icon: (
                          <Instagram
                            sx={{ fontSize: 40, color: colors.dark }}
                          />
                        ),
                        url: "https://www.instagram.com/krushi.setu/",
                      },
                      {
                        name: "linkedin",
                        icon: (
                          <LinkedIn sx={{ fontSize: 40, color: colors.dark }} />
                        ),
                        url: "#",
                      },
                      {
                        name: "twitter",
                        icon: (
                          <Twitter sx={{ fontSize: 40, color: colors.dark }} />
                        ),
                        url: "#",
                      },
                    ].map((platform) => (
                      <a
                        key={platform.name}
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            backgroundColor: "rgba(255,255,255,0.1)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            transition: "all 0.3s ease",
                            ":hover": {
                              backgroundColor: "rgba(255,255,255,0.2)",
                              transform: "scale(1.1)",
                            },
                          }}
                        >
                          {platform.icon}
                        </Box>
                      </a>
                    ))}
                  </Box>
                </Box>

                {/* Quick links section */}
                <Box
                  sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: { xs: "center", md: "flex-start" },
                  }}
                >
                  <Typography
                    sx={{
                      mb: 2,
                      fontFamily: fonts.poppins,
                      fontSize: size.subtitle,
                      fontWeight: 600,
                    }}
                  >
                    {t("quickLinks")}
                  </Typography>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                      gap: 1.5,
                      justifyItems: { xs: "center", sm: "flex-start" },
                    }}
                  >
                    {[
                      { label: t("aboutUs"), action: aboutUsPage },
                      {
                        label: t("termsConditions"),
                        action: termsConditionPage,
                      },
                      { label: t("privacyPolicy"), action: privacyPolicyPage },
                      { label: t("faqs"), action: faqsPage },
                      { label: t("rfTitle"), action: refundPolicyPage },
                      { label: t("spTitle"), action: shippingPolicyPage },
                    ].map((item, index) => (
                      <Typography
                        key={index}
                        onClick={item.action}
                        sx={{
                          fontFamily: fonts.poppins,
                          cursor: "pointer",
                          fontSize: 14,
                          opacity: 0.8,
                          ":hover": {
                            opacity: 1,
                            textDecoration: "underline",
                            color: colors.primary_dark,
                          },
                          transition: "all 0.2s ease",
                        }}
                      >
                        {item.label}
                      </Typography>
                    ))}
                  </Box>
                </Box>

                {/* Contact info section */}
                <Box
                  sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: { xs: "center", md: "flex-start" },
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 600,
                      mb: 2,
                      fontFamily: fonts.poppins,
                      fontSize: size.subtitle,
                    }}
                  >
                    {t("contactUs")}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 1.5,
                      alignItems: { xs: "center", md: "flex-start" },
                    }}
                  >
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                    >
                      <LocationOn sx={{ fontSize: 20, opacity: 0.8 }} />
                      <Typography
                        sx={{
                          fontSize: 14,
                          opacity: 0.8,
                          fontFamily: fonts.poppins,
                        }}
                      >
                        123 Farm Street, Agricultural City
                      </Typography>
                    </Box>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                    >
                      <Email sx={{ fontSize: 20, opacity: 0.8 }} />
                      <Typography
                        sx={{
                          fontSize: 14,
                          opacity: 0.8,
                          fontFamily: fonts.poppins,
                        }}
                      >
                        contact@krushisetu.com
                      </Typography>
                    </Box>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                    >
                      <Phone sx={{ fontSize: 20, opacity: 0.8 }} />
                      <Typography
                        sx={{
                          fontSize: 14,
                          opacity: 0.8,
                          fontFamily: fonts.poppins,
                        }}
                      >
                        +91 9876543210
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>

              {/* Copyright section */}
              <Box
                sx={{
                  borderTop: "1px solid rgba(255,255,255,0.1)",
                  marginTop: 4,
                  paddingTop: 3,
                  textAlign: "center",
                }}
              >
                <Typography
                  sx={{ fontSize: 12, opacity: 0.7, fontFamily: fonts.poppins }}
                >
                  © {new Date().getFullYear()} Krushi Setu. All rights
                  reserved.
                </Typography>
              </Box>
            </Box>
          </>
        </Box>
      )}

      {addPlots && (
        <Box sx={{ margin: 5 }}>
          <AddPlots
            userData={userData}
            setAddPlots={setAddPlots}
            setShowBtn={setShowBtn}
            setShowCard={setShowCard}
            setIsRender={setIsRender}
          />
        </Box>
      )}
    </>
  );
};

export default Home;
