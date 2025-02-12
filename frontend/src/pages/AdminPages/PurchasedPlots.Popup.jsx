import React, { useState, useEffect } from "react";
import { Box, Typography, Card, CardContent, Button } from "@mui/material";
import { colors, fonts, size } from "../../ColorFont/color";
import Carousel from "react-material-ui-carousel";
import { Close, LocationCity, Toys } from "@mui/icons-material";
import { url } from "../../ConstUrl/Url";

const PurchasedPlotsPopup = ({ buyerId, isOpen, onClose }) => {
  const [purchasedPlots, setPurchasedPlots] = useState([]);

  useEffect(() => {
    if (buyerId) {
      fetch(`${url}/api/purchasedPlots/${buyerId}`)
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
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.title,
            color: colors.primary_dark,
            marginBottom: 2,
            fontWeight: 600,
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
              justifyContent: "center",
              gap: 5,
            }}
          >
            {purchasedPlots.map((plot, index) => (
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
                            padding: 2,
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
                      {plot.state}, {plot.taluka}, {plot.village}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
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
                    <Box sx={{ marginTop: 1 }}>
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
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      marginTop: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.title,
                        fontWeight: 600,
                      }}
                    >
                      {plot.contactNumber}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-end",
            alignItems: "center",
            marginTop: 2,
          }}
        >
          <Button
            onClick={onClose}
            variant="contained"
            size="small"
            sx={{ backgroundImage: colors.button, fontFamily: fonts.poppins }}
          >
            Close
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default PurchasedPlotsPopup;
