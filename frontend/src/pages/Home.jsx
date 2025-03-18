import React, { useEffect, useRef, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Divider,
  IconButton,
  Paper,
  TextField,
  Card,
  CardContent,
  CardActions,
  Typography,
  LocationOnIcon,
  Chip,
  Stack,
  Rating,
  Modal,
  Dialog,
  DialogContent,
  Skeleton,
} from "@mui/material";
import {
  Call,
  Close,
  GetApp,
  Search,
  Star,
  StarBorder,
  SubdirectoryArrowRight,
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
}) => {
  // const searchInputRef = useRef(null);
  const navigate = useNavigate();

  const userId = userData?._id;
  const { t } = useTranslation();
  const [purchasedPlots, setPurchasedPlots] = useState(null);
  const [images, setImages] = useState([]);
  const [plots, setPlots] = useState([]);
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [openPopup, setOpenPopup] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const activePage = useActivePage();
  const [ViewedPlots, setViewedPlots] = useState(null);
  const [isUpgradePopupOpen, setOpenUpgradePopup] = useState(false);
  const [open, setOpen] = useState(false);
  const value = 5;
  const [isBuyer, setIsBuyer] = useState(false);
  const [isSeller, setIsSeller] = useState(false);
  const [displaySponsored, setDisplaySponsored] = useState([]);
  const [isChange, setIsChange] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);

  useEffect(() => {
    if (role === "Buyer") {
      setIsBuyer(true);
      setIsSeller(false);
    } else if (role === "Seller") {
      setIsSeller(true);
      setIsBuyer(false);
    } else {
      setIsBuyer(true);
      setIsSeller(true);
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
      const response = await fetch(`${url}/api/display-plots-home`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log(data); // Check the API response
      setDisplaySponsored(data);
    } catch (error) {
      console.error("Error fetching sponsored plots:", error);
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
      <Box sx={{ background: colors.background3 }}>
        {/* Banner section */}
        <Box sx={{ padding: "14px", position: "relative" }}>
          {images.length === 0 ? (
            <Skeleton
              variant="rectangular"
              width="100%"
              height={200}
              sx={{ borderRadius: "10px" }}
            />
          ) : (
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
                  padding: 5,
                  marginInline: 10,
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
                  }}
                >
                  <img
                    src={`${url}/${image.url}`}
                    alt={image.name}
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />
                </Box>
              ))}
            </Carousel>
          )}
        </Box>

        <>
          {/* Heading*/}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: 10,
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: 40,
                  color: colors.primary_dark,
                  fontWeight: 600,
                  marginBottom: 10,
                }}
              >
                Bridge between Farmers & Global Market
              </Typography>
            </motion.div>
          </Box>

          {/* Sponsored Card section */}
          <Box sx={{ margin: "14px" }}>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 5,
                justifyContent: "center",
                margin: "14px",
                marginBottom: 10,
              }}
            >
              {displaySponsored.length === 0
                ? // Skeleton for 3 placeholder cards
                  Array.from({ length: 3 }).map((_, index) => (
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
                : // Actual sponsored cards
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
                                  backgroundColor: colors.background,
                                  opacity: "30%",
                                  color: colors.primary_dark,
                                  padding: 3,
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
                            label={plot.isAvailable ? "For Sale" : "Sold"}
                            sx={{
                              background: plot.isAvailable
                                ? `${colors.primary}90`
                                : `${colors.text}90`,
                              color: "black",
                              fontFamily: fonts.poppins,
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
                                <GetApp sx={{ fontSize: size.label }} /> Get
                                Contact
                              </Button>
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
                }}
              >
                Key Support Services for Businesses
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              margin: 5,
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  marginBottom: 2,
                }}
              >
                <img
                  src="transport.png"
                  alt=""
                  style={{ width: 80, height: 80 }}
                />
              </Box>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.dark,
                }}
              >
                Transport Services
              </Typography>
            </Box>

            <Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  marginBottom: 2,
                }}
              >
                <img
                  src="pallet.png"
                  alt=""
                  style={{ width: 80, height: 80 }}
                />
              </Box>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.dark,
                }}
              >
                Packaging and Storage
              </Typography>
            </Box>

            <Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  marginBottom: 2,
                }}
              >
                <img
                  src="labourer.png"
                  alt=""
                  style={{ width: 80, height: 80 }}
                />
              </Box>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.dark,
                }}
              >
                Skilled Labor Services
              </Typography>
            </Box>

            <Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  marginBottom: 2,
                }}
              >
                <img
                  src="market.png"
                  alt=""
                  style={{ width: 80, height: 80 }}
                />
              </Box>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.dark,
                }}
              >
                Market Insights
              </Typography>
            </Box>

            <Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  marginBottom: 2,
                }}
              >
                <img
                  src="traning.png"
                  alt=""
                  style={{ width: 80, height: 80 }}
                />
              </Box>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.dark,
                }}
              >
                Training & Education
              </Typography>
            </Box>

            <Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  marginBottom: 2,
                }}
              >
                <img
                  src="harrow.png"
                  alt=""
                  style={{ width: 80, height: 80, color: "black" }}
                />
              </Box>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.dark,
                }}
              >
                Equipment and Machinery
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ color: colors.dark }} />

          {/* why use krushisetu section */}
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
              }}
            >
              Why Use KrushiSetu
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              margin: 7,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="block.jpg"
                alt=""
                style={{
                  color: colors.primary_dark,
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
                }}
              >
                Avoid Brokers
              </Typography>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.dark,
                }}
              >
                We directly connect you to verified <br /> Farmers to save
                brokerage
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="list.jpg"
                alt=""
                style={{
                  color: colors.primary_dark,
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
                }}
              >
                Free Listing
              </Typography>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.dark,
                }}
              >
                Easy & free crop listing <br /> process for Farmers
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="field.jpg"
                alt=""
                style={{
                  color: colors.primary_dark,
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
                }}
              >
                Shortlist without Visit
              </Typography>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.dark,
                }}
              >
                Smart filters makes <br /> it easy
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="agreement.jpg"
                alt=""
                style={{
                  color: colors.primary_dark,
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
                }}
              >
                Trade Agreement
              </Typography>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.dark,
                }}
              >
                Assistance in creating trade <br /> agreement & paper work
              </Typography>
            </Box>
          </Box>
          <Divider sx={{ color: colors.dark }} />

          {/* We make different section */}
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
              }}
            >
              We Make a Different
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              margin: 7,
            }}
          >
            <Box>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: fonts.poppins,
                  fontSize: 40,
                  color: colors.primary_dark,
                  fontWeight: 600,
                }}
              >
                <CountUp
                  start={0}
                  end={1000000}
                  duration={3}
                  separator=","
                  prefix="₹"
                />{" "}
                {/* 10 Lakhs */}
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.label,
                  color: colors.dark,
                }}
              >
                Brokerage saved monthly
              </Typography>
            </Box>

            <Box>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: fonts.poppins,
                  fontSize: 40,
                  color: colors.primary_dark,
                  fontWeight: 600,
                }}
              >
                <CountUp start={0} end={100} duration={3} suffix="+" />
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.label,
                  color: colors.dark,
                }}
              >
                Customers Connected Monthly
              </Typography>
            </Box>

            <Box>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: fonts.poppins,
                  fontSize: 40,
                  color: colors.primary_dark,
                  fontWeight: 600,
                }}
              >
                <CountUp start={0} end={50} duration={3} suffix="+" />
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.label,
                  color: colors.dark,
                }}
              >
                New Listings Monthly
              </Typography>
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
                Our Customers Love Us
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
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              padding: 10,
              gap: 15,
            }}
          >
            <Box>
              <img
                src="iphone.jpg"
                alt=""
                style={{ width: 400, height: 400 }}
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.title,
                  fontWeight: 600,
                  color: colors.primary_dark,
                  marginBottom: 5,
                  paddingLeft: 3,
                }}
              >
                Find A New Plot On The Go
              </Typography>

              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.subtitle,
                  paddingLeft: 3,
                  color: colors.dark,
                }}
              >
                Download our app
              </Typography>

              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  paddingLeft: 3,
                  marginBottom: 4,
                  color: colors.dark,
                }}
              >
                Where convenience is at your fingertip
              </Typography>

              <Box>
                {/* <img src="appstore.jpg" alt="" style={{width:280, height:150}} /> */}
                <img
                  className="img2"
                  src="googleplay.png"
                  alt="logo"
                  style={{ width: 200, height: 100, paddingLeft: 3 }}
                />
              </Box>
            </Box>
          </Box>

          {/* find plots and post plots section */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              background: colors.background_light,
              padding: 5,
              marginBottom: 4,
              gap: 40,
            }}
          >
            {/* If user is a Buyer, show only "Find Plots" */}
            {isBuyer && (
              <Box>
                <Typography
                  sx={{
                    textAlign: "center",
                    fontFamily: fonts.poppins,
                    fontSize: size.label,
                    color: colors.primary_dark,
                    fontWeight: 600,
                  }}
                >
                  Find Plots
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    marginBottom: 1,
                    color: colors.dark,
                  }}
                >
                  Select from thousands of options
                </Typography>
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Button
                    variant="contained"
                    sx={{
                      fontFamily: fonts.poppins,
                      backgroundImage: colors.button,
                      padding: "8px 20px",
                      fontSize: size.text,
                      borderRadius: 2,
                      textTransform: "none", // Prevents uppercase text
                      fontSize: size.formLabel,
                      color: colors.light,
                    }}
                    onClick={handleFindNowClick}
                  >
                    Find Now
                  </Button>
                </Box>
              </Box>
            )}

            {/* If user is a Seller, show only "Free Posting" */}
            {isSeller && (
              <Box>
                <Typography
                  sx={{
                    textAlign: "center",
                    fontFamily: fonts.poppins,
                    fontSize: size.label,
                    color: colors.primary_dark,
                    fontWeight: 600,
                  }}
                >
                  List Your Plot
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    marginBottom: 1,
                    color: colors.dark,
                  }}
                >
                  Get the best price for your land
                </Typography>
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Button
                    variant="contained"
                    sx={{
                      fontFamily: fonts.poppins,
                      backgroundImage: colors.button,
                      padding: "8px 20px",
                      fontSize: size.formLabel,
                      borderRadius: 2,
                      textTransform: "none", // Prevents uppercase text
                      color: colors.light,
                    }}
                    onClick={handleFindNowClick}
                  >
                    Free Posting
                  </Button>
                </Box>
              </Box>
            )}
          </Box>

          {/* aboutus t&c p&p faqs section */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: size.label,
                color: colors.text,
                cursor: "pointer",
              }}
              onClick={() => {
                aboutUsPage();
              }}
            >
              About Us
            </Typography>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: size.label,
                color: colors.text,
                cursor: "pointer",
              }}
              onClick={() => {
                termsConditionPage();
              }}
            >
              Terms & Conditions
            </Typography>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: size.label,
                cursor: "pointer",
                color: colors.text,
              }}
              onClick={() => {
                privacyPolicyPage();
              }}
            >
              Privacy & Policy
            </Typography>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: size.label,
                color: colors.text,
                cursor: "pointer",
              }}
              onClick={() => {
                faqsPage();
              }}
            >
              FAQs
            </Typography>
          </Box>
          <Divider sx={{ margin: 5, color: colors.dark }} />

          {/* footer section */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              marginBottom: 3,
            }}
          >
            <img
              className="img1"
              src="facebook.jpg"
              alt="logo"
              style={{
                width: 35,
                height: 35,
                borderRadius: 14,
                cursor: "pointer",
              }}
            />
            <img
              className="img1"
              src="instagram.jpg"
              alt="logo"
              style={{
                width: 35,
                height: 35,
                borderRadius: 14,
                cursor: "pointer",
              }}
            />
            <img
              className="img1"
              src="linkedin.jpg"
              alt="logo"
              style={{
                width: 35,
                height: 35,
                borderRadius: 14,
                cursor: "pointer",
              }}
            />
            <img
              className="img1"
              src="twitter.jpg"
              alt="logo"
              style={{
                width: 35,
                height: 35,
                borderRadius: 14,
                cursor: "pointer",
              }}
            />
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 4,
            }}
          >
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: size.formLabel,
                color: colors.dark,
              }}
            >
              All Rights Reserved & &#xA9; 2025 KrushiSetu
            </Typography>
          </Box>
        </>
      </Box>
    </>
  );
};

export default Home;
