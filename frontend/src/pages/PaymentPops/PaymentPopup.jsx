import React, { useEffect, useState } from "react";
import { Box, Paper, Typography, Button, Snackbar, Alert } from "@mui/material";
import { CurrencyRupee } from "@mui/icons-material";
import { colors, fonts, size } from "../../ColorFont/color";
import { url } from "../../ConstUrl/Url";
import { rzkey } from "../../ConstUrl/Url";
const PaymentPopup = ({ plan, onClose, onPayNow, userData }) => {
  const [openToast, setOpenToast] = useState(false);

  // const handlePayNow = async () => {
  //   onPayNow(plan); (Call this function inside to add the data to user )
  //   setOpenToast(true); // Show success toast
  // };

  // const handlePayNow = async () => {
  //   try {
  //     const response = await fetch(`${url}/orders`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         amount: plan.discountedPrice * 100,
  //       }),
  //     });

  //     const data = await response.json();
  //     const orderId = data.id;

  //     window.location.href = `${url}/payment/${orderId}`;
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  const loadRazorpayScript = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayNow = async () => {
    const res = await loadRazorpayScript(
      "https://checkout.razorpay.com/v1/checkout.js"
    );

    if (!res) {
      alert("Razorpay SDK failed to load. Check your internet connection.");
      return;
    }

    try {
      const orderResponse = await fetch(`http://localhost:5000/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: plan.discountedPrice,
          currency: "INR",
        }),
      });

      const orderData = await orderResponse.json();
      console.log("Order created:", orderData);

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Your Company Name",
        description: `Payment for ${plan.name}`,
        order_id: orderData.id,
        handler: async function (response) {
          console.log("Payment response from Razorpay:", response);

          try {
            const verifyResponse = await fetch(
              `http://localhost:5000/verify-payment`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(response),
              }
            );

            const verifyData = await verifyResponse.json();
            console.log("Verification response:", verifyData);

            if (verifyData.success) {
              setOpenToast(true);
              onPayNow(plan);
              onClose();
            } else {
              alert("Payment verification failed");
            }
          } catch (err) {
            console.error("Error verifying payment:", err);
            alert("Error verifying payment. Check console logs.");
          }
        },
        prefill: {
          name: userData?.name || "Customer",
          email: userData?.email || "customer@example.com",
          contact: userData?.phone || "9999999999",
        },
        theme: { color: "#3399cc" },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error("Payment initiation failed:", error);
      alert("Something went wrong. Please try again later.");
    }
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
            sx={{
              width: "100%",
              backgroundImage: colors.button,
              color: "#fff",
              borderRadius: 2,
              padding: "8px  20px",
              fontSize: size.formLabel,
              fontFamily: fonts.poppins,
            }}
            onClick={handlePayNow}
          >
            Pay Now
          </Button>

          <Button
            variant="outlined"
            sx={{
              width: "100%",
              borderColor: colors.primary_dark,
              color: colors.primary_dark,
              borderRadius: 2,
              padding: "8px  20px",
              fontSize: size.formLabel,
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
