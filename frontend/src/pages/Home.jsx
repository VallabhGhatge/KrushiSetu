import React, { useEffect, useRef, useState } from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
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
} from "@mui/material";
import { Search, StarBorder } from "@mui/icons-material";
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
import { Navigate, Router, useNavigate } from "react-router-dom";
import { useActivePage } from "@toolpad/core/useActivePage";
import { router } from "react-router-dom";
import SearchBar from "./SearchBar";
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

const Home = (userData, props, setUserData) => {
  // const searchInputRef = useRef(null);
  const navigate = useNavigate();

  const role = userData?.role;
  const userId = userData?._id;
  console.log("user fdetails", userData);
  const { t } = useTranslation();
  const [images, setImages] = useState([]);
  const [plots, setPlots] = useState([]);
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [openPopup, setOpenPopup] = useState(false);
  const [purchasedPlots, setPurchasedPlots] = useState([]);
  const activePage = useActivePage();
  const { onSearchInputClick } = props;

  // const handleSearch = () => {
  //   if (onSearchInputClick) {
  //     onSearchInputClick();
  //   }
  // };
  const handleSearch = () => {
    navigate(`/search`, { state: { focusSearch: true } });
  };
  // const handleSearch = () => {
  //   navigate("/home", { state: { focusSearch: true } });
  // };
  useEffect(() => {
    fetch(`http://localhost:5000/api/plots`)
      .then((response) => response.json())
      .then((data) => setPlots(data.paginatedPlots))
      .catch((error) => console.error(error));
  }, [userData]);

  const sponsoredPlots = plots.filter(
    (plot) => plot.sponsoredHoursRemaining > 1
  );

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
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
          slidesToShow: 2,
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

  const styleHover = {};
  const handleGetContact = (plot) => {
    const userId = userData?._id;
    const plotId = plot?._id;
    console.log("userData", userData);

    if (!userData) {
      alert("Please login to view plot details.");
      return;
    } else if (userData.noOfContacts <= 0) {
      // If no contacts and plot details are not already viewed, show upgrade popup
      if (
        !userData?.purchasedPlots?.some(
          (purchasedPlot) => purchasedPlot.plotId === plotId
        )
      ) {
        alert("buy plan");
        return;
      }
    } else if (userData.role === "Buyer") {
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
            setSelectedPlot(plot);
            setOpenPopup(true);
          }
        })
        .catch((error) => console.error(error));
    } else {
      alert("Only Buyer Can View Contact");
    }
  };
  useEffect(() => {
    fetch(`http://localhost:5000/api/images`).then((response) =>
      response.json().then((data) => setImages(data))
    );
  }, []);
  return (
    <Box sx={{ background: colors.background3 }}>
      <Box sx={{ paddingTop: 5 }}>
        <Slider {...settings} autoplay={true} autoplaySpeed={2000}>
          {images.map((image, index) => (
            <Box key={index}>
              <img
                src={image.url}
                alt={image.name}
                style={{ width: "100%", height: "120px" }}
              />
            </Box>
          ))}
        </Slider>
      </Box>
      <Box sx={{ margin: "20px" }}>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 5,
            justifyContent: "center",
            margin: "20px",
            marginTop: 0,
          }}
        >
          {sponsoredPlots.slice(0, 3).map((plot, index) => (
            <Card
              key={index}
              sx={{
                width: "30%",
                borderRadius: "30px",
                background: colors.background,
                boxShadow: 10,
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
                  <Chip
                    size="small"
                    label={plot.isAvailable ? "For Sale" : "Sold"}
                    sx={{
                      background: plot.isAvailable
                        ? `${colors.primary}90`
                        : `${colors.sold}90`,
                      color: "black",
                      fontFamily: fonts.poppins,
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    paddingLeft: 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: 10,
                    }}
                  >
                    {new Date(plot.createdAt).toLocaleString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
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
                    }}
                  >
                    <Typography
                      sx={{
                        color: colors.primary_dark,
                        fontWeight: 600,
                        fontFamily: fonts.poppins,
                        fontSize: size.title,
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
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontWeight: 600,
                        fontSize: size.formLabel,
                      }}
                    >
                      Address:
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 12,
                        fontFamily: fonts.poppins,
                        marginLeft: 1,
                      }}
                    >
                      {plot.state || "Unknown State"},{" "}
                      {plot.taluka || "Unknown Taluka"}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginTop: 1,
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        marginTop: 1,
                        gap: 1,
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontFamily: fonts.poppins,
                          fontSize: size.formLabel,
                        }}
                      >
                        Area:
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 12,
                          fontFamily: fonts.poppins,
                        }}
                      >
                        {plot.area || "N/A"} Ghuntas
                      </Typography>
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontWeight: 600,
                        fontSize: 30,
                        color: colors.primary_dark,
                      }}
                    >
                      ₹{plot.amount || "N/A"}
                    </Typography>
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
                  {userData?.purchasedPlots?.some(
                    (purchasedPlot) => purchasedPlot.plotId === plot._id
                  ) ? (
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.title,
                      }}
                    >
                      {plot.contactNumber || "no phone number"}
                    </Typography>
                  ) : (
                    <Button
                      variant="contained"
                      sx={{
                        backgroundImage: colors.button,
                        width: "100%",
                        borderRadius: 5,
                        fontFamily: fonts.poppins,
                      }}
                      onClick={() => handleGetContact(plot)}
                      // onClick={() => {
                      //   alert(
                      //     "this page is under maintainance , kindly try from List Plot Page"
                      //   );
                      // }}
                    >
                      Get Contact
                    </Button>
                  )}
                </CardActions>
              </Box>
            </Card>
          ))}
        </Box>
        <ContactPopup
          open={openPopup}
          onClose={() => setOpenPopup(false)}
          contactNumber={selectedPlot?.contactNumber}
        />
      </Box>
      <>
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
              }}
            >
              Bridge between Farmers & Global Market
            </Typography>
          </motion.div>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 10,
            marginBottom: 20,
          }}
        >
          <Button>
            <SearchBar />
          </Button>

          {/* <TextField
            label="search for plots"
            variant="outlined"
            color="#01AA4F"
            onClick={handleSearch}
            slotProps={{
              input: {
                endAdornment: (
                  <IconButton type="button" aria-label="search" size="small">
                    <Search />
                  </IconButton>
                ),
                sx: { pr: 0.5, width: "600px" },
              },
            }}
            sx={{
              display: { xs: "none", md: "inline-block" },
              mr: 1,
            }}
          /> */}
        </Box>

        <Box sx={{ background: colors.primary_light, padding: 1 }}>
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
                fontSize: size.formLabel,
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
              sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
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
              <img src="pallet.png" alt="" style={{ width: 80, height: 80 }} />
            </Box>
            <Typography
              sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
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
              sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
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
              <img src="market.png" alt="" style={{ width: 80, height: 80 }} />
            </Box>
            <Typography
              sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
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
              <img src="traning.png" alt="" style={{ width: 80, height: 80 }} />
            </Box>
            <Typography
              sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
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
              sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
            >
              Equipment and Machinery
            </Typography>
          </Box>
        </Box>

        <Divider />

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
              }}
            >
              Assistance in creating trade <br /> agreement & paper work
            </Typography>
          </Box>
        </Box>
        <Divider />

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
              sx={{ fontFamily: fonts.poppins, fontSize: size.label }}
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
              sx={{ fontFamily: fonts.poppins, fontSize: size.label }}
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
              sx={{ fontFamily: fonts.poppins, fontSize: size.label }}
            >
              New Listings Monthly
            </Typography>
          </Box>
        </Box>

        <Box sx={{ background: colors.primary_light, padding: 5 }}>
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
                    {[...Array(5)].map((_, i) => (
                      <StarBorder key={i} />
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
                  <Typography sx={{ fontSize: 14, fontFamily: fonts.poppins }}>
                    "{testimonial.review}"
                  </Typography>
                </Paper>
              </Box>
            ))}
          </Slider>
        </Box>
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
            <img src="iphone.jpg" alt="" style={{ width: 400, height: 400 }} />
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

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            background: colors.primary_light,
            padding: 5,
            marginBottom: 4,
            gap: 30,
          }}
        >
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
              }}
            >
              Select from thousands of option
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Button
                variant="contained"
                size="small"
                sx={{
                  fontFamily: fonts.poppins,
                  backgroundImage: colors.button,
                }}
              >
                Find Now
              </Button>
            </Box>
          </Box>
          <Divider orientation="vertical" flexItem />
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
              }}
            >
              Get the best price for your land
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Button
                variant="contained"
                size="small"
                sx={{
                  fontFamily: fonts.poppins,
                  backgroundImage: colors.button,
                }}
              >
                Free Posting
              </Button>
            </Box>
          </Box>
        </Box>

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
          >
            About Us
          </Typography>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.label,
              color: colors.text,
            }}
          >
            Terms & Conditions
          </Typography>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.label,
              color: colors.text,
            }}
          >
            Privacy & Policy
          </Typography>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.label,
              color: colors.text,
            }}
          >
            FAQs
          </Typography>
        </Box>
        <Divider sx={{ margin: 5 }} />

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
            sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
          >
            All Rights Reserved & &#xA9; 2025 KrushiSetu
          </Typography>
        </Box>
      </>
    </Box>
  );
};

export default Home;
