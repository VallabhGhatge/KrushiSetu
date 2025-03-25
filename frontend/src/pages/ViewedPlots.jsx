import React, { useEffect, useState } from "react";
import { Box, Typography, Card, CardContent, Pagination } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { colors, fonts, size } from "../ColorFont/color";
import Carousel from "react-material-ui-carousel";
import { url } from "../ConstUrl/Url";
import { SubdirectoryArrowRight } from "@mui/icons-material";

const ViewedPlots = ({ userData }) => {
  console.log("user data for purchasedPlots", userData);
  const userId = userData?._id;
  const [wishlistPlots, setWishlistPlots] = useState([]);
  const [page, setPage] = useState(1);
  const [pageData, setPageData] = useState(null);

  console.log("userId:", userId);

  const handleChange = (event, value) => {
    setPage(value);

    // console.log("Page changed", value);
  };

  useEffect(() => {
    if (userId) {
      fetch(`${url}/api/purchasedPlots/${userId}?page=${page}`)
        .then((response) => response.json())
        .then((data) => {
          console.log("purchasedPlots data:", data);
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
          fontFamily: fonts.poppins,
          color: colors.primary_dark,
          fontWeight: 600,
          marginBottom: 3,
          fontSize: size.title,
        }}
      >
        My Viewed Plots
      </Typography>

      {wishlistPlots.length === 0 ? (
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            color: colors.primary_dark,
            fontSize: size.formLabel,
          }}
        >
          Your purchasedPlots is empty.
        </Typography>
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

                <Box
                  sx={{
                    position: "absolute",
                    zIndex: 10,
                    top: 80,
                    left: -25, // Adjust left position for the corner
                    background: "#B40E0E",
                    fontFamily: fonts.poppins,
                    color: "white",
                    padding: "5px 40px",
                    transform: "rotate(-45deg)", // Rotate for ribbon effect
                    transformOrigin: "0 0",
                    fontWeight: "bold",
                    fontSize: "12px", // Adjust font size to fit within the ribbon
                  }}
                >
                  PURCHASED
                </Box>

                <Box sx={{ paddingInline: "14px" }}>
                  <Typography
                    sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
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
              </Box>

              <CardContent>
                <Box sx={{ marginBottom: "14px" }}>
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontFamily: fonts.poppins,
                      fontSize: size.label,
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

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    marginTop: 2,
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
              </CardContent>

              <Box sx={{ padding: "14px" }}>
                <Box
                  sx={{
                    textAlign: "center",
                    backgroundColor: "green",
                    borderRadius: 10,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: "6px 16px",
                    width: "100%", // Ensures it takes full available width
                    maxWidth: "500px", // Optional: Prevents it from being too wide on large screens
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.text,
                      fontWeight: 600,
                      color: "white",
                    }}
                  >
                    {plot.contactNumber}
                  </Typography>
                </Box>
              </Box>
            </Card>
          ))}
        </Box>
      )}
      {pageData && (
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
