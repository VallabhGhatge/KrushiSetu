// PaymentPopupSeller.jsx
import React from "react";
import { Box, Paper, Typography, Button } from "@mui/material";
import { colors, fonts } from "../../ColorFont/color";
import { CurrencyRupee } from "@mui/icons-material";
import { url } from "../../ConstUrl/Url";

const PaymentPopupSeller = ({ plan, onClose, onPayNow, userData }) => {
  const handlePayNow = async () => {
    try {
      const response = await fetch(
        `${url}/api/buy-seller-plan`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: userData._id,
            planId: plan._id,
          }),
        }
      );
      const data = await response.json();
      console.log("Plan purchase response:", data);
      alert("Plan purchased successfully!");

      // Call handleChoosePlanSeller after payment is successful
      onPayNow(plan);
    } catch (error) {
      console.error("Error purchasing plan:", error);
      alert("Failed to purchase plan.");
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
