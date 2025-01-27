// PaymentPopupSeller.jsx
import React from "react";
import { Box, Paper, Typography, Button } from "@mui/material";
import { colors, fonts } from "../../ColorFont/color";
import { CurrencyRupee } from "@mui/icons-material";

const PaymentPopupSeller = ({ plan, onClose, onPayNow, userData }) => {
  const handlePayNow = async () => {
    const userId = userData?._id;
    const planId = plan._id;

    try {
      const response = await fetch(
        "http://localhost:5000/api/buy-seller-plan",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId, planId }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log("Plan purchase response:", data);
        alert("Plan purchased successfully!");

        onClose();

        // Update the userData with the new sponsored hours and purchased plans
        // setUserData(data.user);
      } else {
        const errorData = await response.json();
        console.error("Failed to purchase the plan:", errorData);
        alert("Failed to purchase the plan.");
      }
    } catch (error) {
      console.error("Error purchasing plan:", error);
      alert("An error occurred while purchasing the plan.");
    }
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
          background: colors.background3,
          marginLeft: 20,
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: 25,
            fontWeight: 600,
            marginBottom: 3,
            color: colors.primary_dark,
          }}
        >
          {plan.name}
        </Typography>
        <Typography
          sx={{
            fontSize: 15,
            fontWeight: 500,
            fontFamily: fonts.poppins,
            color: colors.primary_dark,
          }}
        >
          Sponsored Hours: {plan.sponseredHrs}
        </Typography>
        <Typography
          sx={{
            fontSize: 45,
            fontWeight: 600,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 1,
            marginTop: 1,
            fontFamily: fonts.poppins,
            color: colors.primary_dark,
          }}
        >
          <CurrencyRupee sx={{ color: colors.primary_dark }} />
          {plan.discountedPrice}
          <Typography sx={{ fontFamily: fonts.poppins }}>/Month</Typography>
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
              backgroundImage: colors.button,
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

export default PaymentPopupSeller;
