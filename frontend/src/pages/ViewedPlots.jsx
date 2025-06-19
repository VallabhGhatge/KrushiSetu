import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Pagination,
  useMediaQuery,
  useTheme,
  Button,
} from "@mui/material";
import { colors, fonts, size } from "../ColorFont/color";
import Carousel from "react-material-ui-carousel";
import { url } from "../ConstUrl/Url";
import { Call, SubdirectoryArrowRight } from "@mui/icons-material";
import { useTranslation } from "react-i18next";

const ViewedPlots = ({ userData }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const userId = userData?._id;
  const [wishlistPlots, setWishlistPlots] = useState([]);
  const [page, setPage] = useState(1);
  const [pageData, setPageData] = useState(null);

  const handleChange = (event, value) => {
    setPage(value);
  };

  useEffect(() => {
    if (userId) {
      fetch(`${url}/api/purchasedPlots/${userId}?page=${page}`)
        .then((response) => response.json())
        .then((data) => {
          setWishlistPlots(data.paginatedPlots || []);
          setPageData(data);
        })
        .catch((error) =>
          console.error("Error fetching purchasedPlots:", error)
        );
    }
  }, [userId, page]);

  return (
    <Box sx={{ margin: "14px" }}>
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
        {t("myViewedPlots")}
      </Typography>

      {wishlistPlots.length === 0 ? (
      <Box sx={{ 
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  p: 4,
  textAlign: 'center',
  gap: 3
}}>
  <Box sx={{ 
    width: 200,
    height: 200,
    mb: 2
  }}>
    <img 
      src="/empty-plots-illustration.svg"  
      alt="Empty plots illustration"
      style={{ 
        width: '100%',
        height: '100%',
        objectFit: 'contain'
      }}
    />
  </Box>

  <Typography
    sx={{
      fontFamily: fonts.poppins,
      color: colors.primary_dark,
      fontSize: '1.2rem',
      fontWeight: 600,
      mb: 1
    }}
  >
    No Plots Purchased Yet
  </Typography>

  <Typography
    sx={{
      fontFamily: fonts.poppins,
      color: colors.text_secondary,
      fontSize: size.formLabel,
      maxWidth: '400px',
      mb: 3
    }}
  >
    It looks like you haven't added any plots to your portfolio yet. Browse our premium selections and start building your land investments today.
  </Typography>

  <Button
    variant="contained"
    sx={{
      bgcolor: colors.primary,
      color: colors.white,
      fontFamily: fonts.poppins,
      px: 4,
      py: 1.5,
      borderRadius: '8px',
      textTransform: 'none',
      fontSize: '1rem',
      '&:hover': {
        bgcolor: colors.primary_dark,
        transform: 'translateY(-2px)',
        boxShadow: 2
      },
      transition: 'all 0.3s ease'
    }}
  
  >
    Browse Available Plots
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
          {wishlistPlots.map((plot, index) => (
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

                <Box
                  sx={{
                    position: "absolute",
                    zIndex: 10,
                    top: 70, // Adjusted for smaller image
                    left: -20, // Adjusted for mobile
                    background: "#B40E0E",
                    fontFamily: fonts.poppins,
                    color: "white",
                    padding: "5px 30px", // Smaller ribbon on mobile
                    transform: "rotate(-45deg)",
                    transformOrigin: "0 0",
                    fontWeight: "bold",
                    fontSize: isMobile ? "10px" : "12px", // Smaller text on mobile
                  }}
                >
                  PURCHASED
                </Box>

                <Box sx={{ paddingInline: isMobile ? "16px" : "16px" }}>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: isMobile ? size.smallText : size.formLabel,
                    }}
                  >
                    {new Date(plot.purchaseDate).toLocaleString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "numeric",
                      minute: "numeric",
                      hour12: true,
                    })}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    marginBottom: isMobile ? 1 : 2,
                    paddingInline: isMobile ? "16px" : "16px",
                    marginTop: isMobile ? 1 : 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontFamily: fonts.poppins,
                      fontSize: isMobile ? size.smallText : size.label,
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
                      sx={{ fontSize: isMobile ? "16px" : "inherit" }}
                    />
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: isMobile ? size.smallText : size.subtitle,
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
                    flexDirection: isMobile ? "row" : "row", // Always row (removed column)
                    alignItems: "baseline", // Consistent alignment
                    gap: 1,
                    paddingInline: isMobile ? "16px" : "16px",
                    flexWrap: isMobile ? "nowrap" : "wrap", // Prevent wrapping on mobile
                    overflow: "hidden", // Hide overflow
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontWeight: 600,
                      fontSize: isMobile ? size.smallText : size.text,
                      whiteSpace: "nowrap", // Prevent label from wrapping
                    }}
                  >
                    {t("address")}:
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: isMobile ? size.smallText : size.formLabel,
                      fontFamily: fonts.poppins,
                      whiteSpace: "nowrap", // Prevent text from wrapping
                      overflow: "hidden",
                      textOverflow: "ellipsis", // Add ellipsis if text overflows
                      maxWidth: isMobile ? "calc(100% - 60px)" : "none", // Reserve space for label
                    }}
                  >
                    {plot.state || "Unknown State"},{" "}
                    {plot.taluka || "Unknown Taluka"}
                  </Typography>
                </Box>
              </Box>

              <CardContent sx={{ padding: isMobile ? "16px" : "16px" }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: isMobile ? "row" : "row", // Always row (no column stacking)
                    alignItems: "center", // Consistent vertical alignment
                    justifyContent: "space-between", // Forces space-between on all screens
                    marginBottom: 1,
                    gap: 1,
                    width: "100%", // Ensures full width for space-between
                  }}
                >
                  {/* Area Box */}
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
                        fontSize: isMobile ? size.smallText : size.text,
                      }}
                    >
                      {t("area")}:
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: isMobile ? size.smallText : size.formLabel,
                        fontFamily: fonts.poppins,
                      }}
                    >
                      {plot.area || "N/A"} {plot.areaUnit}
                    </Typography>
                  </Box>

                  {/* Price */}
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontWeight: 600,
                      fontSize: isMobile ? size.subtitle : size.title,
                      color: colors.primary_dark,
                      whiteSpace: "nowrap", // Prevent price from wrapping
                    }}
                  >
                    ₹{plot.amount || "N/A"}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    marginTop: isMobile ? 1 : 0,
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
                        fontSize: isMobile ? size.smallText : size.label,
                      }}
                    />
                    <Typography
                      component="a"
                      href={`tel:${plot.contactNumber}`}
                      sx={{
                        fontFamily: fonts.poppins,
                        fontWeight: 600,
                        color: "white",
                        textDecoration: "none",
                        cursor: "pointer",
                        fontSize: isMobile ? size.smallText : size.text,
                      }}
                    >
                      {plot.contactNumber || "No phone number"}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
      {pageData && pageData.pageCount >0 && (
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
            count={pageData.pageCount}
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

export default ViewedPlots;
