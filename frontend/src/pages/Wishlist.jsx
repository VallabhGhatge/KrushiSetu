import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { useParams } from "react-router-dom";
import { colors, fonts, size } from "../ColorFont/color";
import Chip from "@mui/material/Chip";
import { Favorite } from "@mui/icons-material";
import Carousel from "react-material-ui-carousel";
import { url } from "../ConstUrl/Url";

const Wishlist = ({ userData }) => {
  console.log("user data for wishlist", userData);
  const userId = userData?._id;
  const [wishlistPlots, setWishlistPlots] = useState([]);

  console.log("userId:", userId);

  useEffect(() => {
    if (userId) {
      fetch(`${url}/api/wishlist/${userId}`)
        .then((response) => response.json())
        .then((data) => {
          console.log("Wishlist data:", data);
          setWishlistPlots(data.wishlist || []);
        })
        .catch((error) => console.error("Error fetching wishlist:", error));
    }
  }, [userId]);
  const handleRemoveFromWishlist = (plotId) => {
    fetch(`${url}/api/wishlist/${userId}/${plotId}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          // Remove the plot from the state
          setWishlistPlots((prevPlots) =>
            prevPlots.filter((plot) => plot._id !== plotId)
          );
        }
      })
      .catch((error) => console.error("Error removing from wishlist:", error));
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

      {wishlistPlots.length === 0 ? (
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
                  <Button sx={{minWidth: 0, padding: 0.5, backgroundColor:'#ffffff', borderRadius:3, opacity:'90%'}}>
                      <Favorite
                      onClick={() => handleRemoveFromWishlist(plot._id)}
                      sx={{color:'#C91A1A',}}
                    />
                  </Button>
               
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
                        sx={{
                          color: "black",
                          fontFamily: fonts.poppins,
                          fontSize: size.formLabel,
                        }}
                      />
                    ) : ( */}
                  <Chip
                    size="small"
                    label={plot?.isAvailable ? "For Sale" : "Sold"}
                    sx={{
                      background: plot?.isAvailable
                        ? `${colors.primary}90`
                        : `${colors.sold}90`,
                      color: "black",
                      fontFamily: fonts.poppins,
                    }}
                  />
                  {/* )} */}
                </Box>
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
                      fontSize: size.title,
                    }}
                  >
                    {plot.category.join(", ")}
                  </Typography>
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.formLabel,
                      fontWeight: 600,
                    }}
                  >
                    Address:
                  </Typography>
                </Box>
                <Box>
                  <Typography
                    sx={{
                      fontSize: 12,
                      fontFamily: fonts.poppins,
                      marginLeft: 1,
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
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontFamily: fonts.poppins,
                      color: colors.primary_dark,
                      fontSize: 30,
                    }}
                  >
                    ₹{plot.amount}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default Wishlist;
