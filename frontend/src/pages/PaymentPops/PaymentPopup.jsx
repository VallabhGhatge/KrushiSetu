import React from "react";
import { Box, Paper, Typography, Button } from "@mui/material";
import { CurrencyRupee } from "@mui/icons-material";

const PaymentPopup = ({ plan, onClose, onPayNow, userData }) => {
  const handlePayNow = async () => {
    onPayNow(plan);
  };

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(95, 90, 90, 0.42)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <Paper
        sx={{
          padding: 4,
          width: "25%",
          borderRadius: 5,
          background: "#fff",
          marginLeft: 20,
        }}
      >
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontSize: 25,
            fontWeight: 600,
            marginBottom: 3,
          }}
        >
          {plan.name}
        </Typography>
        {plan.contacts && (
          <Typography
            sx={{
              fontSize: 15,
              fontWeight: 500,
              fontFamily: "Poppins",
            }}
          >
            Number of Contacts up to {plan.contacts}
          </Typography>
        )}
        {plan.sponseredHrs && (
          <Typography
            sx={{
              fontSize: 15,
              fontWeight: 500,
              fontFamily: "Poppins",
            }}
          >
            Sponsored Hours: {plan.sponseredHrs}
          </Typography>
        )}
        <Typography
          sx={{
            fontSize: 45,
            fontWeight: 600,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 1,
            marginTop: 1,
            fontFamily: "Poppins",
          }}
        >
          <CurrencyRupee />
          {plan.discountedPrice}
          <Typography>/Month</Typography>
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            marginTop: 5,
          }}
        >
          <Button
            variant="contained"
            sx={{
              width: "100%",
              backgroundImage: "linear-gradient(to right, #4CAF50, #8BC34A)",
              borderRadius: 2,
            }}
            onClick={handlePayNow}
          >
            Pay Now
          </Button>
        </Box>
        <Button sx={{ marginTop: 2, width: "100%" }} onClick={onClose}>
          Close
        </Button>
      </Paper>
    </Box>
  );
};

export default PaymentPopup;
