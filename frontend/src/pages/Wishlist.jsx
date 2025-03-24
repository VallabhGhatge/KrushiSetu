import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Modal,
  Snackbar,
  Alert,
  Pagination,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { useParams } from "react-router-dom";
import { colors, fonts, size } from "../ColorFont/color";
import Chip from "@mui/material/Chip";
import {
  Call,
  Close,
  Favorite,
  GetApp,
  SubdirectoryArrowRight,
} from "@mui/icons-material";
import Carousel from "react-material-ui-carousel";
import { url } from "../ConstUrl/Url";
import EditPlot from "./EditPlot";
import Backdrop from "@mui/material/Backdrop";
import ContactPopup from "../components/ViewDetails";

const Wishlist = ({ userData, setUserData, role }) => {
  console.log("user data for wishlist", userData);
  const userId = userData?._id;
  const [pageData, setPageData] = useState(null);

  const [wishlistPlots, setWishlistPlots] = useState({});
  const [plots, setPlots] = useState([]);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [isModalClosed, setIsModalClosed] = useState(false);
  const [isUpgradePopupOpen, setOpenUpgradePopup] = useState(false);
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [openPopup, setOpenPopup] = useState(false);
  const [plotDetails, setPlotDetails] = useState();
  const [editPlot, setEditPlot] = useState(null);
  const [sortBy, setSortBy] = useState("");
  const [openToast, setOpenToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isContactPopClose, setIsContactPopClose] = useState(false);
  const [purchasedPlots, setPurchasedPlots] = useState(null);
  const [page, setPage] = useState(1);
  const [sortby, setSortby] = useState("");
  const [isChange, setIsChange] = useState(false);

  console.log("userId:", userId);

  useEffect(() => {
    console.log("Before", userId);
    if (userId) {
      fetch(`${url}/api/wishlist/${userId}?page=${page}`)
        .then((response) => response.json())
        .then((data) => {
          console.log("Wishlist data:", data);
          console.log("Data type:", typeof data);
          console.log("Data keys:", Object.keys(data));
          setWishlistPlots(data);
          setPageData(data);
        })
        .catch((error) => console.error("Error fetching wishlist:", error));
    }
  }, [userId, isModalClosed, openPopup, page]);

  useEffect(() => {
    console.log("Wishlist plots state:", wishlistPlots);
  }, [wishlistPlots]);

  const handleRemoveFromWishlist = (plotId) => {
    fetch(`${url}/api/wishlist/${userId}/${plotId}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setWishlistPlots((prevPlots) => {
            const newPlots = { ...prevPlots };
            newPlots.paginatedPlots = newPlots.paginatedPlots.filter(
              (plot) => plot._id !== plotId
            );
            return newPlots;
          });
        }
      })
      .catch((error) => console.error("Error removing from wishlist:", error));
  };

  const handleGetContact = (plot) => {
    const userId = userData?._id;
    const plotId = plot?._id;
    console.log("role", role);
    const userrole = userData?.role;
    console.log("user role", userrole);
    if (!userData) {
      alert("Please login to view plot details.");
      return;
    } else if (userData.noOfContacts <= 0) {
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
          setUserData(data.user);
          setSelectedPlot(plot);
          setOpenPopup(true);
        }
      })
      .catch((error) => console.error(error));
  };

  const handleToast = (message) => {
    setToastMessage(message);
    setOpenToast(true);
  };

  const handleUpdatePlot = (updatedPlot) => {
    setPlots((prevPlots) =>
      prevPlots.map((plot) =>
        plot._id === updatedPlot._id ? { ...plot, ...updatedPlot } : plot
      )
    );
  };

  const handleCloseEditModal = () => {
    setOpenEditModal(false);
    setIsModalClosed((prev) => !prev);
  };

  const handleEditPlot = (plot) => {
    console.log("plot details after click on edit plot", plot);
    setEditPlot(plot);
    setPlotDetails(plot);
    setOpenEditModal(true);
  };

  useEffect(() => {
    fetch(`${url}/api/plots?disabled=false`)
      .then((response) => response.json())
      .then((data) => {
        setPlots(data.paginatedPlots);
      })
      .catch((error) => console.error(error));
  }, [userData]);

  useEffect(() => {
    fetchViewedPlots();
  }, [userId, isContactPopClose]);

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
  const handleChange = (event, value) => {
    setPage(value);

    // console.log("Page changed", value);
  };
  return (
    <Box sx={{ margin: "14px" }}>
      <Typography
        sx={{
          fontFamily: fonts.poppins,
          color: colors.primary_dark,
          fontWeight: 600,
          marginBottom: 3,
          fontSize: size.title,
        }}
      >
        My Wishlist
      </Typography>

      {wishlistPlots.paginatedPlots &&
      wishlistPlots.paginatedPlots.length === 0 ? (
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            color: colors.primary_dark,
            fontSize: size.formLabel,
          }}
        >
          Your wishlist is empty.
        </Typography>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 5,
            justifyContent: "center",
          }}
        >
          {wishlistPlots.paginatedPlots &&
            wishlistPlots.paginatedPlots.map((plot, index) => (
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

                  {plot.sponsoredHoursRemaining > 0 && (
                    <Box
                      sx={{
                        position: "absolute",
                        zIndex: 10,
                        top: 80,
                        left: -25, // Adjust left position for the corner
                        background: "linear-gradient(to left,#FFD700,#FFD700)",
                        fontFamily: fonts.poppins,
                        color: "black",
                        padding: "5px 40px",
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
                    <Favorite
                      onClick={() => {
                        handleRemoveFromWishlist(plot._id);
                        handleToast("Removed from wishlist"); // Show toast when the button is clicked
                      }}
                      sx={{
                        minWidth: 0,
                        padding: "2px",
                        backgroundColor: "#ffffff",
                        borderRadius: 2,
                        opacity: "90%",
                        cursor: "pointer", // Ensure it's clickable
                        color: "#C91A1A",
                      }}
                    />

                    <Snackbar
                      open={openToast}
                      autoHideDuration={3000} // Automatically hide after 3 seconds
                      onClose={() => setOpenToast(false)}
                      anchorOrigin={{ vertical: "bottom", horizontal: "right" }} // Position at top right
                    >
                      <Alert
                        onClose={() => setOpenToast(false)}
                        severity="success"
                        sx={{
                          backgroundColor: "black", // Green background for "success"
                          color: "white",
                        }}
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
                      label={plot?.isAvailable ? "For Sale" : "Sold"}
                      sx={{
                        background: plot?.isAvailable
                          ? `${colors.primary}90`
                          : `${colors.sold}90`,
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
                      }}
                    >
                      {plot.category && plot.category.length > 0
                        ? plot.category.map((category, i) => {
                            return (
                              <>
                                {category}
                                {i < plot.category.length - 1 && ", "}{" "}
                              </>
                            );
                          })
                        : "No category available"}
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                      }}
                    >
                      <SubdirectoryArrowRight />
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
                      }}
                    >
                      Address:
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: size.formLabel,
                        fontFamily: fonts.poppins,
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
                        }}
                      >
                        Area:
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: size.formLabel,
                          fontFamily: fonts.poppins,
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
                    {userData?.purchasedPlots?.some(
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
                            backgroundColor: colors.primary_light,
                            borderRadius: 2,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: 0.5,
                            padding: "8px 20px",
                            width: "100%", // Ensures it takes full available width
                            maxWidth: "500px", // Optional: Prevents it from being too wide on large screens
                            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)", // Realistic depth
                          }}
                        >
                          <Call sx={{ color: "white", fontSize: size.label }} />
                          <Typography
                            component="a"
                            href={`tel:${plot.contactNumber}`}
                            sx={{
                              fontFamily: fonts.poppins,
                              fontWeight: 600,
                              fontSize: size.formLabel,
                              color: "white",
                              textDecoration: "none", // Removes underline
                              cursor: "pointer", // Indicates it's clickable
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
                        }}
                        onClick={() => handleGetContact(plot)}
                      >
                        <GetApp sx={{ fontSize: size.label }} />
                        Get Contact
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            ))}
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
      )}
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

export default Wishlist;
