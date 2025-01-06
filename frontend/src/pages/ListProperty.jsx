import React, { useState, useEffect } from "react";
import { Box } from "@mui/material";
import Button from "@mui/material/Button";
import ListPlots from "../components/ListPlots";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Chip from "@mui/material/Chip";

const ListProperty = () => {
  const [showPlots, setShowPlots] = useState(false);
  const [showBtn, setShowBtn] = useState(true);
  const [showCard, setShowCard] = useState(true);
  const [plots, setPlots] = useState([]);

  const handleAddPlotClick = () => {
    setShowPlots(true);
    setShowBtn(false);
    setShowCard(false);
  };

  // Fetch data from the backend
  useEffect(() => {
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
        console.log("Plots fetched");
        console.log(data);
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <Box>
      <Box sx={{ margin: 5 }}>
        {showBtn && (
          <Button
            variant="contained"
            sx={{ marginBottom: 5, background: "#01AA4F" }}
            onClick={handleAddPlotClick}
          >
            Add Plot
          </Button>
        )}

        {showPlots && <ListPlots />}
      </Box>

      {showCard && (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            justifyContent: "center",
            margin: 5,
          }}
        >
          {plots.map((plot, index) => (
            <Card
              key={index}
              sx={{
                maxWidth: 345,
                borderRadius: 3,
                boxShadow: "1px solid black",
              }}
            >
              <CardMedia
                component="img"
                height="194"
                image={
                  plot.photos?.[0]
                    ? `http://localhost:5000/${plot.photos[0]}`
                    : "default-placeholder.jpg"
                }
              />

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
                    <Typography sx={{ color: "#01AA4F", fontWeight: 550 }}>
                      {plot.category}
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
                      {plot.taluka || "Unknown taluka"},{" "}
                      {plot.village || "Unknownvillage"}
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
                </CardActions>
              </Box>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default ListProperty;
