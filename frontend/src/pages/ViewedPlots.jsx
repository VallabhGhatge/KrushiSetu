import React, { useEffect, useState } from "react";
import { Box, Typography, Card, CardContent } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { colors, fonts, size } from "../ColorFont/color";
import Carousel from "react-material-ui-carousel";
import { url } from "../ConstUrl/Url";

const ViewedPlots = ({ userData }) => {
  console.log("user data for purchasedPlots", userData);
  const userId = userData?._id;
  const [wishlistPlots, setWishlistPlots] = useState([]);

  console.log("userId:", userId);

  useEffect(() => {
    if (userId) {
      fetch(`${url}/api/purchasedPlots/${userId}`)
        .then((response) => response.json())
        .then((data) => {
          console.log("purchasedPlots data:", data);
          setWishlistPlots(data.purchasedPlots || []);
        })
        .catch((error) =>
          console.error("Error fetching purchasedPlots:", error)
        );
    }
  }, [userId]);

  return (
    <Box sx={{ margin: "20px" }}>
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
            gap: 3,
            justifyContent: "space-between",
          }}
        >
          {wishlistPlots.map((plot, index) => (
            <Card
              key={index}
              sx={{
                width: 320,
                borderRadius: 3,
                background: colors.background,
                boxShadow: 1,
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
                            borderRadius: "8px",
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
                        borderRadius: "8px",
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
                      borderRadius: "8px",
                    }}
                  />
                )}
              </Box>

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
                    }}
                  >
                    {plot.category.join(", ")}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <LocationOnIcon
                    sx={{ width: 18, color: colors.primary_dark }}
                  />
                  <Typography
                    sx={{
                      fontSize: size.formLabel,
                      fontFamily: fonts.poppins,
                      color: colors.primary_dark,
                    }}
                  >
                    {plot.state}, {plot.taluka}, {plot.village}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: 2,
                    marginBottom: 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontFamily: fonts.poppins,
                      color: colors.primary_dark,
                    }}
                  >
                    Price: ₹ {plot.amount}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.formLabel,
                      fontWeight: 600,
                    }}
                  >
                    {plot.contactNumber}
                  </Typography>
                </Box>
                <Typography
                  sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
                >
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontWeight: 600,
                      color: colors.primary_dark,
                    }}
                  >
                    Purchase Date:
                  </Typography>
                  {new Date(plot.purchaseDate).toLocaleString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "numeric",
                    minute: "numeric",
                    hour12: true,
                  })}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default ViewedPlots;
