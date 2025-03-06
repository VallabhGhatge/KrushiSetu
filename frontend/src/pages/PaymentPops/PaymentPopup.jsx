import React, { useEffect, useState } from "react";
import { Box, Paper, Typography, Button, Snackbar, Alert } from "@mui/material";
import { CurrencyRupee } from "@mui/icons-material";
import { colors, fonts, size } from "../../ColorFont/color";

const PaymentPopup = ({ plan, onClose, onPayNow, userData }) => {
  const [openToast, setOpenToast] = useState(false);

  // const handlePayNow = async () => {
  //   onPayNow(plan); (Call this function inside to add the data to user )
  //   setOpenToast(true); // Show success toast
  // };
  const handlePayNow = async () => {
    try {
      const response = await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: plan.discountedPrice * 100, // amount in the smallest currency unit
        }),
      });

      const data = await response.json();
      const orderId = data.id;

      window.location.href = `http://localhost:5000/payment/${orderId}`;
    } catch (error) {
      console.error(error);
    }
  };

  const createOrder = async () => {
    const response = await fetch("http://localhost:5000/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: 100, // amount in the smallest currency unit
      }),
    });

    const data = await response.json();
    return data.id;
  };

  const getPaymentLink = async (orderId) => {
    const response = await fetch(`http://localhost:5000/payment/${orderId}`, {
      method: "GET",
    });

    const data = await response.json();
    return data.paymentLink;
  };
  const handleCloseToast = () => {
    setOpenToast(false);
  };

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 3000,
        backdropFilter: "blur(5px)",
      }}
    >
      <Paper
        sx={{
          padding: 4,
          width: "50%",
          maxWidth: 500,
          borderRadius: 12,
          background: "#fff",
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.2)",
          border: "2px solid rgba(0, 255, 0, 0.4)",
          transition: "transform 0.3s ease",
          "&:hover": { transform: "scale(1.02)" },
        }}
      >
        {/* Plan Title */}
        <Typography
          sx={{
            fontSize: 30,
            fontWeight: 700,
            marginBottom: 3,
            fontFamily: fonts.poppins,
            color: colors.primary_dark,
          }}
        >
          {plan.name}
        </Typography>

        {/* Plan Details */}
        {plan.contacts && (
          <Typography
            sx={{ fontSize: 20, marginBottom: 2, fontFamily: fonts.poppins }}
          >
            Number of Contacts{" "}
            <Typography
              component="span"
              sx={{
                fontFamily: fonts.poppins,
                fontWeight: 600,
                color: colors.primary_dark,
                fontSize: 22,
              }}
            >
              {plan.contacts}
            </Typography>
          </Typography>
        )}

        {plan.sponseredHrs && (
          <Typography
            sx={{ fontSize: 20, marginBottom: 2, fontFamily: fonts.poppins }}
          >
            Sponsored Hours{" "}
            <Typography
              component="span"
              sx={{
                fontFamily: fonts.poppins,
                fontWeight: 600,
                color: colors.primary_dark,
                fontSize: 22,
              }}
            >
              {plan.sponseredHrs}
            </Typography>
          </Typography>
        )}

        {/* Price */}
        <Typography
          sx={{
            fontSize: 36,
            fontWeight: 600,
            marginTop: 3,
            fontFamily: fonts.poppins,
            color: colors.primary_dark,
          }}
        >
          ₹{plan.discountedPrice}
        </Typography>

        {/* Buttons */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            marginTop: 4,
          }}
        >
          <Button
            variant="contained"
            size="small"
            sx={{
              width: "100%",
              backgroundImage: colors.button,
              color: "#fff",
              borderRadius: 8,
              paddingY: 1,
              fontSize: 18,
              "&:hover": {
                transform: "scale(1.05)",
                transition: "all 0.3s ease",
              },
              fontFamily: fonts.poppins,
            }}
            onClick={handlePayNow}
          >
            Pay Now
          </Button>

          <Button
            variant="outlined"
            size="small"
            sx={{
              width: "100%",
              borderColor: colors.primary_dark,
              color: colors.primary_dark,
              borderRadius: 8,
              paddingY: 1,
              fontSize: 18,
              "&:hover": {
                backgroundColor: "rgba(0, 0, 0, 0.1)",
                transform: "scale(1.05)",
                transition: "all 0.3s ease",
              },
              fontFamily: fonts.poppins,
            }}
            onClick={onClose}
          >
            Close
          </Button>
        </Box>
      </Paper>

      {/* Snackbar (Toast Notification) */}
      <Snackbar
        open={openToast}
        autoHideDuration={3000}
        onClose={handleCloseToast}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseToast}
          severity="success"
          sx={{ backgroundColor: "black", color: "white" }} // Change background color to green
        >
          Payment Successful! 🎉
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default PaymentPopup;
