import React, { useState, useEffect } from "react";
import { Box, Typography, Card, CardContent } from "@mui/material";
import { colors, fonts, size } from "../../ColorFont/color";
import Carousel from "react-material-ui-carousel";
import { Close, LocationCity } from "@mui/icons-material";

const PurchasedPlotsPopup = ({ buyerId, isOpen, onClose }) => {
  const [purchasedPlots, setPurchasedPlots] = useState([]);

  useEffect(() => {
    if (buyerId) {
      fetch(`http://localhost:5000/api/purchasedPlots/${buyerId}`)
        .then((response) => response.json())
        .then((data) => {
          setPurchasedPlots(data.purchasedPlots || []);
        })
        .catch((error) =>
          console.error("Error fetching purchasedPlots:", error)
        );
    }
  }, [buyerId]);

  if (!isOpen) return null;

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <Box
        sx={{
          width: "80%",
          height: "80%",
          backgroundColor: "white",
          padding: 2,
          borderRadius: 2,
          overflowY: "auto",
          display:'flex',
          flexDirection:'column'
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.title,
            color: colors.primary_dark,
            marginBottom: 2,
          }}
        >
          Purchased Plots
        </Typography>
        {purchasedPlots.length === 0 ? (
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
              color: colors.primary_dark,
            }}
          >
            No purchased plots found.
          </Typography>
        ) : (
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            {purchasedPlots.map((plot, index) => (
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
                            src={`http://localhost:5000/${photo}`}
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
                        src={`http://localhost:5000/${plot.photos[0]}`}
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
                    <LocationCity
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
                    <p>{plot.contactNumber}</p>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
         <Close onClick={onClose}/>
      </Box>
    </Box>
  );
};

export default PurchasedPlotsPopup;
