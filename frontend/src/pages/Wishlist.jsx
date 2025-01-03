import React from "react";
import { Box } from "@mui/material";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Chip from "@mui/material/Chip";

const Wishlist = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        margin: 5,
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
              <Typography sx={{ color: "#01AA4F", fontWeight: 550 }}>
                Pomegranate Farm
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
              <Typography sx={{ fontWeight: 550 }}>Area:</Typography>
              <Typography>2000 Sq.ft</Typography>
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
            <Typography>$500.00</Typography>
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
              <Typography sx={{ color: "#01AA4F", fontWeight: 550 }}>
                Pomegranate Farm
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
              <Typography sx={{ fontWeight: 550 }}>Area:</Typography>
              <Typography>2000 Sq.ft</Typography>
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
            <Typography>$500.00</Typography>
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
              <Typography sx={{ color: "#01AA4F", fontWeight: 550 }}>
                Pomegranate Farm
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
              <Typography sx={{ fontWeight: 550 }}>Area:</Typography>
              <Typography>2000 Sq.ft</Typography>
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
            <Typography>$500.00</Typography>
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
    </Box>
  );
};

export default Wishlist;
