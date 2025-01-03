import React from "react";
import { Box } from "@mui/material";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const PlansPricing = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        gap: 10,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10,
      }}
    >
      <Card
        sx={{
          maxWidth: 500,
          borderRadius: 3,
          boxShadow: "1px solid black",
        }}
      >
        <CardMedia
          component="img"
          height="194"
          image="D.jpg"
          alt="Paella dish"
          sx={{ borderEndEndRadius: 10, borderEndStartRadius: 10 }}
        />
        <Box>
          <CardContent>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 1,
              }}
            >
              <Typography
                sx={{ fontSize: 35, fontWeight: 600, color: "#01AA4F" }}
              >
                Basic
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 4,
              }}
            >
              <Typography>
                <ul>
                  <li>10 calls only</li>
                  <li>10 calls only</li>
                  <li>10 calls only</li>
                  <li>10 calls only</li>
                  <li>10 calls only</li>
                </ul>
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Button
                variant="contained"
                sx={{ width: "80%", background: "#01AA4F" }}
              >
                Buy
              </Button>
            </Box>
          </CardContent>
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
          image="Ddd.jpg"
          alt="Paella dish"
          sx={{ borderEndEndRadius: 10, borderEndStartRadius: 10 }}
        />
        <Box>
          <CardContent>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 1,
              }}
            >
              <Typography
                sx={{ fontSize: 35, fontWeight: 600, color: "#01AA4F" }}
              >
                Advanced
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 4,
              }}
            >
              <Typography>
                <ul>
                  <li>10 calls only</li>
                  <li>10 calls only</li>
                  <li>10 calls only</li>
                  <li>10 calls only</li>
                  <li>10 calls only</li>
                </ul>
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Button
                variant="contained"
                sx={{ width: "80%", background: "#01AA4F" }}
              >
                Buy
              </Button>
            </Box>
          </CardContent>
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
          image="Dd.jpg"
          alt="Paella dish"
          sx={{ borderEndEndRadius: 10, borderEndStartRadius: 10 }}
        />
        <Box>
          <CardContent>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 1,
              }}
            >
              <Typography
                sx={{ fontSize: 35, fontWeight: 600, color: "#01AA4F" }}
              >
                Premium
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 4,
              }}
            >
              <Typography>
                <ul>
                  <li>10 calls only</li>
                  <li>10 calls only</li>
                  <li>10 calls only</li>
                  <li>10 calls only</li>
                  <li>10 calls only</li>
                </ul>
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Button
                variant="contained"
                sx={{ width: "80%", background: "#01AA4F" }}
              >
                Buy
              </Button>
            </Box>
          </CardContent>
        </Box>
      </Card>
    </Box>
  );
};

export default PlansPricing;
