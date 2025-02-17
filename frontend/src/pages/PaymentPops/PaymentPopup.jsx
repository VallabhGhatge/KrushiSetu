import React from "react";
import { Box, Paper, Typography, Button } from "@mui/material";
import { CurrencyRupee } from "@mui/icons-material";
import { colors, fonts } from "../../ColorFont/color";

const PaymentPopup = ({ plan, onClose, onPayNow, userData }) => {
  const handlePayNow = async () => {
    onPayNow(plan);
  };

  return (
    <Box
      sx={{
        position: "fixed",
        top: 30,
        left: 50,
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
          width: "30%",
          borderRadius: 5,
          background: colors.background3,
          // marginLeft: 20,
          border: "2px solid green",
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: 30,
            fontWeight: 600,
            marginBottom: 4,
            color: colors.primary_dark,
          }}
        >
          {plan.name}
        </Typography>
        {plan.contacts && (
          <Typography
            sx={{
              fontSize: 20,
              fontWeight: 500,
              fontFamily: fonts.poppins,
            }}
          >
            Number of Contacts up to{" "}
            <Typography
              component="span"
              sx={{
                fontFamily: fonts.poppins,
                fontWeight: 600,
                fontSize: 22,
                color: colors.primary_dark,
              }}
            >
              {plan.contacts}
            </Typography>
          </Typography>
        )}
        {plan.sponseredHrs && (
          <Typography
            sx={{
              fontSize: 20,
              fontWeight: 500,
              fontFamily: fonts.poppins,
            }}
          >
            Sponsored Hours:{" "}
            <Typography
              component="span"
              sx={{
                fontFamily: fonts.poppins,
                fontWeight: 600,
                fontSize: 25,
                color: colors.primary_dark,
              }}
            >
              {plan.sponseredHrs}
            </Typography>
          </Typography>
        )}
        <Typography
          sx={{
            fontSize: 30,
            fontWeight: 600,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            marginTop: 3,
            fontFamily: fonts.poppins,
          }}
        >
          ₹{plan.discountedPrice}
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
              borderRadius: 5,
              fontFamily: fonts.poppins,
            }}
            onClick={handlePayNow}
          >
            Pay Now
          </Button>
        </Box>
        <Button
          variant="contained"
          sx={{
            marginTop: 2,
            width: "100%",
            backgroundImage: colors.button,
            borderRadius: 5,
          }}
          onClick={onClose}
        >
          Close
        </Button>
      </Paper>
    </Box>
  );
};

export default PaymentPopup;
