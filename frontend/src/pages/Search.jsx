import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Carousel from "react-material-ui-carousel";
import { useLocation } from "react-router-dom";

const Search = () => {
  const [keyword, setKeyword] = useState("");
  const [plots, setPlots] = useState([]);
  const location = useLocation();

  const handleSearch = async () => {
    try {
      const response = await fetch(`http://localhost:5000/search/${keyword}`);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      setPlots(data);
    } catch (error) {
      console.error("Error fetching search results:", error);
    }
  };
  useEffect(() => {
    // Extract the keyword from the URL query parameters
    const params = new URLSearchParams(location.search);
    const searchKeyword = params.get("keyword");
    if (searchKeyword) {
      setKeyword(searchKeyword); // Update the state with the keyword
      handleSearch(searchKeyword); // Perform the search
    }
  }, [location]);

  return (
    <div style={{ padding: "20px" }}>
      <input
        type="text"
        placeholder="Enter keyword"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        style={{ padding: "10px", width: "300px", marginRight: "10px" }}
      />

      <Button
        variant="contained"
        onClick={handleSearch}
        style={{ padding: "10px" }}
        size="small"
      >
        Search
      </Button>
      {/* button for clear search result */}
      <Button onClick={() => setPlots([])}>Clear Search Results</Button>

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
                        <span key={i}>
                          {category}
                          {i < plot.category.length - 1 && ", "}
                        </span>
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
                  <Typography>{plot.area || "N/A"} Ghuntas</Typography>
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
                <Typography>₹{plot.amount || "N/A"}</Typography>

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
    </div>
  );
};

export default Search;
