import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Modal,
  Snackbar,
  Alert,
  Pagination,
  useTheme,
  useMediaQuery,
  Skeleton,
} from "@mui/material";
import { colors, fonts, size } from "../ColorFont/color";
import Chip from "@mui/material/Chip";
import {
  Agriculture,
  Call,
  Close,
  Favorite,
  GetApp,
  SubdirectoryArrowRight,
} from "@mui/icons-material";
import Carousel from "react-material-ui-carousel";
import { url } from "../ConstUrl/Url";
import ContactPopup from "../components/ViewDetails";
import { t } from "i18next";

const Wishlist = ({ userData, setUserData, role, handleListPlotPage }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const userId = userData?._id;
  const [pageData, setPageData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [wishlistPlots, setWishlistPlots] = useState({});
  const [plots, setPlots] = useState([]);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [isModalClosed, setIsModalClosed] = useState(false);
  const [isUpgradePopupOpen, setOpenUpgradePopup] = useState(false);
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [openPopup, setOpenPopup] = useState(false);
  const [plotDetails, setPlotDetails] = useState();
  const [editPlot, setEditPlot] = useState(null);
  const [openToast, setOpenToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isContactPopClose, setIsContactPopClose] = useState(false);
  const [purchasedPlots, setPurchasedPlots] = useState(null);
  const [page, setPage] = useState(1);
  const [isChange, setIsChange] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [isLoadingContact, setIsLoadingContact] = useState(false);

  useEffect(() => {
    if (userId) {
      setIsLoading(true);
      fetch(`${url}/api/wishlist/${userId}?page=${page}`)
        .then((response) => response.json())
        .then((data) => {
          setWishlistPlots(data);
          setPageData(data);
          setIsLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching wishlist:", error);
          setIsLoading(false);
        });
    }
  }, [userId, isModalClosed, openPopup, page]);

  const handleRemoveFromWishlist = (plotId) => {
    setIsRemoving(true);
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
        setIsRemoving(false);
      })
      .catch((error) => {
        console.error("Error removing from wishlist:", error);
        setIsRemoving(false);
      });
  };

  const handleGetContact = (plot) => {
    const userId = userData?._id;
    const plotId = plot?._id;
    const userrole = userData?.role;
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

    setIsLoadingContact(true);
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
        setIsLoadingContact(false);
      })
      .catch((error) => {
        console.error(error);
        setIsLoadingContact(false);
      });
  };

  const handleToast = (message) => {
    setToastMessage(message);
    setOpenToast(true);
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
          setPurchasedPlots(data.purchasedPlots);
        })
        .catch((error) =>
          console.error("Error fetching purchasedPlots:", error)
        );
    }
  };
  const handleChange = (event, value) => {
    setPage(value);
  };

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
    <Box sx={{ margin: "14px" }}>
      {isUpgradePopupOpen && (
        <UpgradePlanPopup onClose={() => setOpenUpgradePopup(false)} />
      )}
      <Typography
        sx={{
          fontFamily: "Poppins, sans-serif",
          fontSize: isMobile ? 24 : 35,
          fontWeight: 600,
          color: colors.primary_dark,
          textAlign: "center",
          paddingX: isMobile ? 2 : 0,
          textDecoration: "underline",
          textDecorationThickness: "3px", // Controls underline thickness
          textUnderlineOffset: "8px", // Controls distance from text
          marginBottom: 5,
        }}
      >
        {t("myWishlist")}
      </Typography>

      {isLoading ? (
        // Skeleton loading state
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 5,
            justifyContent: "center",
            margin: "14px",
          }}
        >
          {Array.from({ length: 3 }).map((_, index) => (
            <Card
              key={index}
              sx={{
                width: isMobile ? "85%" : "30%",
                minWidth: isMobile ? "none" : "300px",
                borderRadius: "30px",
                background: colors.background,
                border: "1px solid rgba(128, 128, 128, 0.5)",
                marginBottom: isMobile ? 2 : 0,
              }}
            >
              {/* Image skeleton */}
              <Skeleton
                variant="rectangular"
                width="100%"
                height={isMobile ? 180 : 250}
                sx={{
                  borderRadius: "30px",
                  margin: isMobile ? "10px" : "12px",
                }}
              />

              {/* Date and status skeleton */}
              <Box sx={{ paddingInline: "16px", marginBottom: "10px" }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "5px",
                  }}
                >
                  <Skeleton variant="text" width="40%" height={16} />
                  <Skeleton
                    variant="rectangular"
                    width={60}
                    height={24}
                    sx={{ borderRadius: 2 }}
                  />
                </Box>
              </Box>

              {/* Category skeleton */}
              <Box sx={{ paddingInline: "16px", marginBottom: "10px" }}>
                <Skeleton variant="text" width="70%" height={18} />
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    marginTop: "5px",
                  }}
                >
                  <Skeleton variant="circular" width={16} height={16} />
                  <Skeleton
                    variant="text"
                    width="50%"
                    height={16}
                    sx={{ marginLeft: 1 }}
                  />
                </Box>
              </Box>

              {/* Address skeleton */}
              <Box sx={{ paddingInline: "16px", marginBottom: "10px" }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 1,
                  }}
                >
                  <Skeleton variant="text" width="15%" height={14} />
                  <Skeleton variant="text" width="60%" height={14} />
                </Box>
              </Box>

              {/* Price and area skeleton */}
              <Box sx={{ paddingInline: "16px", marginBottom: "10px" }}>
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
                    <Skeleton variant="text" width="15%" height={14} />
                    <Skeleton variant="text" width="25%" height={14} />
                  </Box>
                  <Skeleton variant="text" width="30%" height={20} />
                </Box>
              </Box>

              {/* Button skeleton */}
              <Box sx={{ paddingInline: "16px", paddingBottom: "15px" }}>
                <Skeleton
                  variant="rectangular"
                  width="100%"
                  height={36}
                  sx={{ borderRadius: 2 }}
                />
              </Box>
            </Card>
          ))}
        </Box>
      ) : wishlistPlots.paginatedPlots &&
      wishlistPlots.paginatedPlots.length === 0 ? (
        <Box sx={{ textAlign: "center", py: 4 }}>
          <Box sx={{ maxWidth: 200, mx: "auto", mb: 2 }}>
            <img
              src="wishlist.png" // Use an empty basket or field illustration
              alt="Empty wishlist"
              style={{ width: "100%", opacity: 0.8 }}
            />
          </Box>

          <Typography
            sx={{
              fontFamily: fonts.poppins,
              color: colors.primary_dark,
              fontSize: size.subtitle,
              fontWeight: 600,
              mb: 1,
            }}
          >
            Your Farming Wishlist is Empty
          </Typography>

          <Typography
            sx={{
              fontFamily: fonts.poppins,
              color: colors.text_secondary,
              fontSize: size.formLabel,
              mb: 3,
              maxWidth: 400,
              mx: "auto",
            }}
          >
            No plots saved yet! Like a careful farmer selecting seeds, bookmark
            your favorite plots to revisit later.
          </Typography>

          <Button
            variant="contained"
            onClick={handleListPlotPage}
            sx={{
              fontFamily: fonts.poppins,
              backgroundImage: colors.button,
              borderRadius: "8px",
              px: 4,
              py: 1.5,
              fontSize: size.formLabel,
              textTransform: "none",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              "&:hover": {
                transform: "translateY(-2px)",
              },
            }}
          >
            <Agriculture sx={{ mr: 1, fontSize: 20 }} />
            Explore Plots
          </Button>
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 5,
            justifyContent: "center",
            margin: "14px",
          }}
        >
          {wishlistPlots.paginatedPlots &&
            wishlistPlots.paginatedPlots.map((plot, index) => (
              <Card
                key={index}
                sx={{
                  width: isMobile ? "85%" : "30%",
                  minWidth: isMobile ? "none" : "300px",
                  borderRadius: "30px",
                  background: colors.background,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  border: "1px solid rgba(128, 128, 128, 0.5)",
                  marginBottom: isMobile ? 2 : 0,
                }}
              >
                <Box sx={{ position: "relative" }}>
                  {Array.isArray(plot.photos) && plot.photos.length > 0 ? (
                    plot.photos.length > 1 ? (
                      <Carousel
                        autoPlay={false}
                        indicators={false}
                        navButtonsAlwaysVisible={!isMobile}
                        navButtonsProps={{
                          style: {
                            backgroundColor: colors.background_light,
                            opacity: "50%",
                            color: colors.primary_dark,
                            padding: isMobile ? 3 : 5,
                            marginInline: isMobile ? 5 : 20,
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
                              height: isMobile ? "180px" : "250px",
                              objectFit: "cover",
                              borderRadius: "30px",
                              padding: isMobile ? "10px" : "12px",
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
                          height: isMobile ? "180px" : "250px",
                          objectFit: "cover",
                          borderRadius: "30px",
                          padding: isMobile ? "10px" : "12px",
                        }}
                      />
                    )
                  ) : (
                    <img
                      src="default/default.png"
                      alt="Default Placeholder"
                      style={{
                        width: "100%",
                        height: isMobile ? "180px" : "250px",
                        objectFit: "cover",
                        borderRadius: "30px",
                        padding: isMobile ? "10px" : "12px",
                      }}
                    />
                  )}

                  {plot.sponsoredHoursRemaining > 0 && (
                    <Box
                      sx={{
                        position: "absolute",
                        zIndex: 10,
                        top: isMobile ? 70 : 80,
                        left: -25,
                        background: "linear-gradient(to left,#FFD700,#FFD700)",
                        fontFamily: fonts.poppins,
                        color: "black",
                        padding: isMobile ? "4px 30px" : "5px 40px",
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
                      top: isMobile ? 15 : 20,
                      right: isMobile ? 15 : 20,
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      padding: 0.5,
                    }}
                  >
                    <Favorite
                      onClick={() => {
                        if (!isRemoving) {
                          handleRemoveFromWishlist(plot._id);
                          handleToast("Removed from wishlist");
                        }
                      }}
                      sx={{
                        minWidth: 0,
                        padding: isMobile ? 0.4 : 0.4,
                        backgroundColor: "#ffffff",
                        borderRadius: 2,
                        opacity: isRemoving ? "50%" : "90%",
                        cursor: isRemoving ? "not-allowed" : "pointer",
                        color: "#C91A1A",
                        fontSize: isMobile ? "1.5rem" : "1.5rem",
                        transition: "all 0.3s ease",
                      }}
                    />

                    <Snackbar
                      open={openToast}
                      autoHideDuration={3000}
                      onClose={() => setOpenToast(false)}
                      anchorOrigin={{
                        vertical: isMobile ? "top" : "bottom",
                        horizontal: "right",
                      }}
                    >
                      <Alert
                        onClose={() => setOpenToast(false)}
                        severity="success"
                        sx={{
                          backgroundColor: "black",
                          color: "white",
                          fontSize: isMobile ? "0.8rem" : "1rem",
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
                      paddingInline: isMobile ? "16px" : "16px",
                      marginTop: isMobile ? 1 : 0,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: isMobile
                          ? size.formLabelMobile
                          : size.formLabel,
                      }}
                    >
                      {new Date(plot.createdAt).toLocaleString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </Typography>

                    <Chip
                      size={isMobile ? "small" : "small"}
                      label={plot?.isAvailable ? t("forSale") : t("sold")}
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
                      marginBottom: isMobile ? 1 : 2,
                      marginTop: isMobile ? 1 : 2,
                      paddingInline: isMobile ? "16px" : "16px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontFamily: fonts.poppins,
                        fontSize: isMobile ? size.labelMobile : size.label,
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
                      <SubdirectoryArrowRight
                        sx={{ fontSize: isMobile ? "1rem" : "1.2rem" }}
                      />
                      <Typography
                        sx={{
                          fontFamily: fonts.poppins,
                          fontSize: isMobile
                            ? size.subtitleMobile
                            : size.subtitle,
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
                      paddingInline: isMobile ? "16px" : "16px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontWeight: 600,
                        fontSize: isMobile ? size.textMobile : size.text,
                      }}
                    >
                      {t("address")}:
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: isMobile
                          ? size.formLabelMobile
                          : size.formLabel,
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
                          fontSize: isMobile ? size.textMobile : size.text,
                        }}
                      >
                        {t("area")}:
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: isMobile
                            ? size.formLabelMobile
                            : size.formLabel,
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
                        fontSize: isMobile ? size.titleMobile : size.title,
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
                            gap: isMobile ? 0.3 : 0.5,
                            padding: isMobile ? "6px 10px" : "8px 20px",
                            width: "100%",
                            maxWidth: "500px",
                            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)",
                          }}
                        >
                          <Call
                            sx={{
                              color: "white",
                              fontSize: isMobile
                                ? size.labelMobile
                                : size.label,
                            }}
                          />
                          <Typography
                            component="a"
                            href={`tel:${plot.contactNumber}`}
                            sx={{
                              fontFamily: fonts.poppins,
                              fontWeight: 600,
                              fontSize: isMobile ? size.text : size.text,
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
                        disabled={isLoadingContact}
                        sx={{
                          backgroundImage: colors.button,
                          width: "100%",
                          borderRadius: 2,
                          fontFamily: fonts.poppins,
                          padding: isMobile ? "6px 10px" : "8px 20px",
                          fontSize: isMobile
                            ? size.formLabelMobile
                            : size.formLabel,
                          textTransform: "none",
                          opacity: isLoadingContact ? 0.7 : 1,
                        }}
                        onClick={() => handleGetContact(plot)}
                      >
                        <GetApp
                          sx={{
                            fontSize: isMobile ? size.labelMobile : size.label,
                            marginRight: isMobile ? "4px" : "8px",
                          }}
                        />
                        {isLoadingContact ? "Loading..." : t("getContact")}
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
            margin: isMobile ? 2 : 4, // Smaller margin on mobile
          }}
        >
          <Pagination
            count={pageData?.pageCount}
            variant="outlined"
            shape="rounded"
            onChange={handleChange}
            page={page}
            size={isMobile ? "small" : "medium"} // Smaller size on mobile
            siblingCount={isMobile ? 0 : 1} // Show fewer pages on mobile
            boundaryCount={isMobile ? 1 : 2} // Show fewer boundary pages on mobile
          />
        </Box>
      )}
    </Box>
  );
};

export default Wishlist;
