/* eslint-disable jsx-a11y/img-redundant-alt */
import React, { useState, useEffect } from "react";
import { Box } from "@mui/material";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Chip from "@mui/material/Chip";
import { colors, fonts } from "../ColorFont/color";
import Carousel from "react-material-ui-carousel";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import AddPlots from "../components/AddPlots";
import AddIcon from "@mui/icons-material/Add";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";

const top100Films = [{ title: "Taluka" }];

const ListPlots = ({ userData }) => {
  const [addPlots, setAddPlots] = useState(false);
  const [showBtn, setShowBtn] = useState(true);
  const [showCard, setShowCard] = useState(true);
  const [plots, setPlots] = useState([]);
  const [isSeller, setIsSeller] = useState(false);
  const [isBuyer, setIsBuyer] = useState(false);
  const role = userData?.role;

  const handleAddPlotClick = () => {
    setAddPlots(true);
    setShowBtn(false);
    setShowCard(false);
  };

  // Fetch data from the backend
  useEffect(() => {
    console.log("User Role: ", role);

    //modify when we add some fuctionality in same page for admin
    if (role == "Seller") {
      setIsSeller(true);
    } else if (role == "Buyer") {
      setIsBuyer(true);
    }

    fetch(`http://localhost:5000/api/plots`)
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Failed to fetch plots.");
        }
      })
      .then((data) => {
        setPlots(data);
        console.log("Plots fetched", data);
      })
      .catch((error) => console.error(error));

    const categories = ["Apple Farm"];
    const state = "";
    const tehsil = "";

    // Construct the URL dynamically
    let url = `http://localhost:5000/api/plots?category=${categories.join(",")}&state=${state}&tehsil=${tehsil}`;

    console.log("Url: " + url);
    //filter data according to category
    fetch(url)
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Failed to fetch plots.");
        }
      })
      .then((data) => {
        console.log("Filtered", data);
      })
      .catch((error) => console.error(error));
  }, []);

  // delete btn
  const handleDelete = (id) => {
    fetch(`http://localhost:5000/api/plots/${id}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Failed to delete plot.");
        }
      })
      .then(() => {
        console.log("Plot deleted successfully");
        setPlots(plots.filter((plot) => plot.id !== id));
      })
      .catch((error) => console.error(error));
  };

  return (
    <>
      <Box sx={{ margin: "20px" }}>
        {isSeller && showBtn && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "flex-end",
            }}
          >
            <Button
              variant="contained"
              sx={{ backgroundImage: colors.button }}
              startIcon={<AddIcon />}
              onClick={handleAddPlotClick}
            >
              Add Plot
            </Button>
          </Box>
        )}

        {addPlots && (
          <AddPlots
            setShowBtn={setShowBtn}
            setShowCard={setShowCard}
            setAddPlots={setAddPlots}
          />
        )}
      </Box>
      <Box></Box>

      {showCard && (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            justifyContent: "space-between",
            margin: "20px",
            marginTop: 0,
          }}
        >
          {plots.map((plot, index) => (
            <Card
              key={index}
              sx={{
                width: 320,
                borderRadius: 3,
                boxShadow: "1px solid black",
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
                          backgroundColor: "rgba(0,0,0,0.5)",
                          color: "white",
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
                    src="default-placeholder.jpg"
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
                        color: "#01AA4F",
                        fontWeight: 550,
                        display: "inline",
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

                    <Chip
                      size="small"
                      label="For Sale"
                      sx={{ background: "#01AA4F", color: "white" }}
                    />
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <LocationOnIcon size="small" />
                    <Typography sx={{ fontSize: 13 }}>
                      {plot.state || "Unknown State"},{" "}
                      {plot.taluka || "Unknown Taluka"},{" "}
                      {plot.village || "Unknown Village"}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      marginTop: 2,
                      gap: 2,
                    }}
                  >
                    <Typography sx={{ fontWeight: 550 }}>Area:</Typography>
                    <Typography>{plot.area || "N/A"} Sq.ft</Typography>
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
                  <Typography>${plot.amount || "N/A"}</Typography>

                  <Button
                    variant="contained"
                    size="small"
                    sx={{ background: "#01AA4F" }}
                  >
                    View Details
                  </Button>
                  {/* <Button
                    variant="contained"
                    size="small"
                    sx={{
                      background: "#d15a40",
                    }}
                    onClick={() => handleDelete(plot._id)}
                  >
                    Remove
                  </Button> */}
                </CardActions>
              </Box>
            </Card>
          ))}
        </Box>
      )}
    </>
  );
};

export default ListPlots;
