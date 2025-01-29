import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Box, Typography, Paper, Button, Skeleton } from "@mui/material";
import { colors, fonts } from "../../ColorFont/color";
import { url } from "../../ConstUrl/Url";

const PurchasedPlansComponent = ({ userId }) => {
  const [purchasedPlans, setPurchasedPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPurchasedPlans = async () => {
      try {
        const response = await fetch(
          `${url}/api/user/${userId}/purchased-plans-details`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch purchased plans");
        }
        const data = await response.json();
        setPurchasedPlans(data.purchasedPlans);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPurchasedPlans();
  }, [userId]);

  if (loading) {
    return (
      <Box sx={{ margin: "20px" }}>
        <Skeleton
          variant="rectangular"
          sx={{ width: 300, height: 40, marginBottom: 5 }}
        />
        <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
        <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
      </Box>
    );
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <Box sx={{ margin: "20px" }}>
      <Typography
        sx={{
          fontFamily: fonts.poppins,
          fontSize: 24,
          color: colors.primary_dark,
          marginBottom: 4,
        }}
      >
        Purchased Plans
      </Typography>
      {purchasedPlans.length > 0 ? (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {purchasedPlans.map((plan) => (
            <Paper key={plan.planId} elevation={4} sx={{ padding: 2 }}>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: 18,
                  color: colors.primary_dark,
                  marginBottom: 1,
                }}
              >
                {plan.name}
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: 16,
                  color: colors.primary_dark,
                  marginBottom: 1,
                }}
              >
                Discounted Price: {plan.discountedPrice}
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: 16,
                  color: colors.primary_dark,
                  marginBottom: 1,
                }}
              >
                Contacts: {plan.contacts}
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: 16,
                  color: colors.primary_dark,
                  marginBottom: 1,
                }}
              >
                Purchase Date: {plan.purchaseDate}
              </Typography>
            </Paper>
          ))}
        </Box>
      ) : (
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: 18,
            color: colors.primary_dark,
            marginBottom: 4,
          }}
        >
          No purchased plans found.
        </Typography>
      )}
    </Box>
  );
};

export default PurchasedPlansComponent;
