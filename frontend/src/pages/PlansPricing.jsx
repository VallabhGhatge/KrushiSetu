import React, { useEffect, useState } from "react";
import { Box, Paper, Typography, Button } from "@mui/material";
import { CurrencyRupee, WorkspacePremium } from "@mui/icons-material";
import SellIcon from "@mui/icons-material/Sell";
import { colors, fonts } from "../ColorFont/color";

const PlansPricing = (userData) => {
  const [plans, setPlans] = useState([]);

  // Fetch plans data from the API
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/plans");
        const data = await response.json();
        setPlans(data);
      } catch (error) {
        console.error("Error fetching plans:", error);
      }
    };

    fetchPlans();
  }, []);

  const handleChoosePlan = async (planId, userData) => {
    const userId = userData?._id;

    try {
      console.log("userId", userId);
      const response = await fetch("http://localhost:5000/api/buy-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId, planId }),
      });

      if (response.ok) {
        alert("Plan purchased successfully!");
        // Optionally, you can update the UI or fetch the updated user data
      } else {
        alert("Failed to purchase the plan.");
      }
    } catch (error) {
      console.error("Error purchasing plan:", error);
      alert("An error occurred while purchasing the plan.");
    }
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 5,
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: 35,
            fontWeight: 600,
            color: colors.primary_dark,
          }}
        >
          Pick your perfect plan
        </Typography>
      </Box>
      <Box
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: 15,
            fontWeight: 500,
            marginBottom: 4,
            color: colors.primary_dark,
          }}
        >
          Get started in complete confidence. Our 30-day money-back guarantee
          means it's risk-free.
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
          margin: 4,
          marginTop: 5,
        }}
      >
        {plans.map((plan) => (
          <Paper
            key={plan._id}
            sx={{
              padding: 4,
              width: "30%",
              display: "flex",
              flexDirection: "column",
              borderRadius: 5,
              border: "1px solid green",
              background: colors.background3,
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
            <Box
              sx={{
                marginBottom: 2,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                fontFamily: fonts.poppins,
              }}
            >
              <Typography
                sx={{
                  fontSize: 15,
                  fontWeight: 500,
                  fontFamily: fonts.poppins,
                  color: colors.primary_dark,
                }}
              >
                Number of Contacts up to {plan.contacts}
              </Typography>
            </Box>
            <Typography
              sx={{
                display: "flex",
                flexDirection: "row",
                fontFamily: fonts.poppins,
                textDecoration: "line-through",
                marginTop: 3,
                color: "gray",
              }}
            >
              <CurrencyRupee sx={{ width: 15, color: "gray" }} />
              {plan.originalPrice}
              <SellIcon sx={{ width: 15 }} />
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <CurrencyRupee sx={{ color: colors.primary_dark }} />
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
                {plan.discountedPrice}
                <Typography sx={{ fontFamily: fonts.poppins }}>
                  /Month
                </Typography>
              </Typography>
            </Box>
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
                onClick={() => handleChoosePlan(plan._id)}
              >
                Choose plan
              </Button>
            </Box>
            <Typography
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                fontSize: 14,
                marginTop: 3,
                color: "gray",
                fontFamily: fonts.poppins,
              }}
            >
              <CurrencyRupee sx={{ width: 16 }} />
              {plan.renewalPrice}/mo when you renew
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default PlansPricing;
