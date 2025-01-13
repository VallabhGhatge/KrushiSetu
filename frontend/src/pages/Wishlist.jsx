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

const Wishlist = ({ userData }) => {
  console.log("user data for wishlist", userData);
  const userId = userData?._id;
  const [wishlistPlots, setWishlistPlots] = useState([]);

  console.log("userId:", userId);

  useEffect(() => {
    if (userId) {
      fetch(`http://localhost:5000/api/wishlist/${userId}`)
        .then((response) => response.json())
        .then((data) => {
          console.log("Wishlist data:", data);
          setWishlistPlots(data.wishlist || []);
        })
        .catch((error) => console.error("Error fetching wishlist:", error));
    }
  }, [userId]);
  const handleRemoveFromWishlist = (plotId) => {
    fetch(`http://localhost:5000/api/wishlist/${userId}/${plotId}`, {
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
              <Box>
                <img
                  src={`http://localhost:5000/${plot.photos[0]}`}
                  alt={`Plot ${index} - Image`}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
                />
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
                    marginTop: 2,
                    gap: 1,
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontFamily: fonts.poppins,
                      color: colors.primary_dark,
                    }}
                  >
                    Price: ${plot.amount}
                  </Typography>
                </Box>
              </CardContent>

              <CardActions>
                <Button
                  size="small"
                  color="primary"
                  onClick={() => handleRemoveFromWishlist(plot._id)}
                >
                  <Favorite/>
                </Button>
              </CardActions>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default Wishlist;
