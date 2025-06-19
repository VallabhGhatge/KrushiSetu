import React, { useState, useEffect } from "react";
import { Box, Typography, Paper, Skeleton } from "@mui/material";
import { colors, fonts } from "../../ColorFont/color";
import { url } from "../../ConstUrl/Url";

const PurchasedPlansComponent = ({ userId }) => {
  const [buyer, setBuyer] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBuyer = async () => {
      try {
        const response = await fetch(
          `${url}/api/users/get-user-by-id/${userId}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch buyer");
        }
        const data = await response.json();
        setBuyer(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBuyer();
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
      {buyer.purchasedPlans.length > 0 ? (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {buyer.purchasedPlans.map((plan) => (
            <Paper key={plan._id} elevation={4} sx={{ padding: 2 }}>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: 18,
                  color: colors.primary_dark,
                  marginBottom: 1,
                }}
              >
                Plan ID: {plan.planId}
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
              <PlanDetails planId={plan.planId} />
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

const PlanDetails = ({ planId }) => {
  const [plan, setPlan] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const response = await fetch(`${url}/api/plans/${planId}`);
        if (!response.ok) {
          throw new Error("Failed to fetch ");
        }
        const data = await response.json();
        setPlan(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, [planId]);

  if (loading) {
    return (
      <Skeleton
        variant="text"
        sx={{ width: 200, height: 40, marginBottom: 1 }}
      />
    );
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <Box>
      <Typography
        sx={{
          fontFamily: fonts.poppins,
          fontSize: 16,
          color: colors.primary_dark,
          marginBottom: 1,
        }}
      >
        Plan Name: {plan.name}
      </Typography>
      <Typography
        sx={{
          fontFamily: fonts.poppins,
          fontSize: 16,
          color: colors.primary_dark,
          marginBottom: 1,
        }}
      >
        Original Price: {plan.originalPrice}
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
    </Box>
  );
};

export default PurchasedPlansComponent;
