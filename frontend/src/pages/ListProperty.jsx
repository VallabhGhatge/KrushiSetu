import * as React from "react";
import { useState } from "react";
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
import {colors,fonts} from "../ColorFont/color"
const ListProperty = () => {
  const [showPlots, setShowPlots] = useState(false);
  const [showBtn, setShowBtn] = useState(true);
  const [showCard, setShowCard] = useState(true);
  const handleAddPlotClick = () => {
    setShowPlots(true);
    setShowBtn(false);
    setShowCard(false);
  };

  return (
    <Box>
      <Box sx={{ margin: 5 }}>
        {showBtn && (
          <Button
            variant="contained"
            sx={{ marginBottom: 5,  backgroundImage:colors.button }}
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
            alignItems: "center",
            flexDirection: "row",
            justifyContent: "space-between",
            margin: 5,
            gap:5
          }}
        >
          <Card
            sx={{
              maxWidth: 345,
              borderRadius: 3,
              boxShadow: "1px solid black",
            }}
          >
            <CardMedia
              component="img"
              height="194"
              image="fruitfarm.jpg"
              alt="Paella dish"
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
                  <Typography sx={{ color:'black', fontWeight: 600,fontFamily:fonts.heading }}>
                    Pomegranate Farm
                  </Typography>
                  <Chip
                    size="small"
                    label="For Sale"
                    sx={{ background:colors.primary, color: "black" }}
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
                  <Typography sx={{ fontSize: 13,fontFamily:fonts.heading }}>
                    India,Maharashtra,Kolhapur,Gadhinglaj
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
                  <Typography sx={{ fontWeight: 600,fontFamily:fonts.heading }}>Area:</Typography>
                  <Typography sx={{fontFamily:fonts.heading}}>2000 Sq.ft</Typography>
                </Box>
              </CardContent>
              <CardActions
                disableSpacing
                sx={{
                  fontWeight: 600,
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  borderTop: "0.5px  solid gray",
                }}
              >
                <Typography sx={{fontFamily:fonts.heading, fontWeight:600}}>$500.00</Typography>

                <Button
                  variant="contained"
                  size="small"
                  sx={{backgroundImage:colors.button}}
                >
                  View Details
                </Button>
              </CardActions>
            </Box>
          </Card>

          <Card
            sx={{
              maxWidth: 345,
              borderRadius: 3,
              boxShadow: "1px solid black",
            }}
          >
            <CardMedia
              component="img"
              height="194"
              image="fruitfarm.jpg"
              alt="Paella dish"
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
                  <Typography sx={{ color:'balck', fontWeight: 600,fontFamily:fonts.heading }}>
                    Pomegranate Farm
                  </Typography>
                  <Chip
                    size="small"
                    label="For Sale"
                    sx={{ background:colors.primary, color: "black" }}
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
                  <Typography sx={{ fontSize: 13,fontFamily:fonts.heading }}>
                    India,Maharashtra,Kolhapur,Gadhinglaj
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
                  <Typography sx={{ fontWeight: 600,fontFamily:fonts.heading }}>Area:</Typography>
                  <Typography sx={{fontFamily:fonts.heading}}>2000 Sq.ft</Typography>
                </Box>
              </CardContent>
              <CardActions
                disableSpacing
                sx={{
                  fontWeight: 600,
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  borderTop: "0.5px  solid gray",
                }}
              >
                <Typography sx={{fontFamily:fonts.heading, fontWeight:600}}>$500.00</Typography>
                <Button
                  variant="contained"
                  size="small"
                  sx={{backgroundImage:colors.button}}
                >
                  View Details
                </Button>
              </CardActions>
            </Box>
          </Card>

          <Card
            sx={{
              maxWidth: 345,
              borderRadius: 3,
              boxShadow: "1px solid black",
            }}
          >
            <CardMedia
              component="img"
              height="194"
              image="fruitfarm.jpg"
              alt="Paella dish"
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
                  <Typography sx={{ color:'balck', fontWeight: 600,fontFamily:fonts.heading }}>
                    Pomegranate Farm
                  </Typography>
                  <Chip
                    size="small"
                    label="For Sale"
                    sx={{ background:colors.primary, color: "black" }}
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
                  <Typography sx={{ fontSize: 13,fontFamily:fonts.heading }}>
                    India,Maharashtra,Kolhapur,Gadhinglaj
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
                  <Typography sx={{ fontWeight: 600,fontFamily:fonts.heading }}>Area:</Typography>
                  <Typography sx={{fontFamily:fonts.heading}}>2000 Sq.ft</Typography>
                </Box>
              </CardContent>
              <CardActions
                disableSpacing
                sx={{
                  fontWeight: 600,
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  borderTop: "0.5px  solid gray",
                }}
              >
                <Typography sx={{fontFamily:fonts.heading, fontWeight:600}}>$500.00</Typography>
                <Button
                  variant="contained"
                  size="small"
                  sx={{backgroundImage:colors.button}}
                >
                  View Details
                </Button>
              </CardActions>
            </Box>
          </Card>
        </Box>
      )}
    </Box>
  );
};

export default ListProperty;
