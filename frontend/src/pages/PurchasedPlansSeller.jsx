import { Box, Paper, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { fonts, size, colors } from "../ColorFont/color";
import { url } from "../ConstUrl/Url";

const PurchasedPlansSeller = ({ userData }) => {
  const userId = userData?._id;
  const [plansData, setPlansData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) {
      const fetchPurchasedPlans = async () => {
        try {
          const response = await fetch(
            `${url}/api/users/${userId}/seller-plan-purchase-history`
          );
          if (!response.ok) {
            throw new Error("Failed to fetch purchased plans details");
          }
          const data = await response.json();
          setPlansData(data.plansData);
          console.log("seller plans", data);
          setLoading(false);
        } catch (err) {
          console.error(err);
          setError(err.message);
          setLoading(false);
        }
      };

      fetchPurchasedPlans();
    }
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <Box sx={{ margin: "20px" }}>
    <Box sx={{ marginBottom: 5 }}>
      <Typography
        sx={{
          fontFamily: "Poppins, sans-serif",
          fontSize: "24px",
          color: "#2C3E50",
          fontWeight: 600,
        }}
      >
        Purchased Plans
      </Typography>
    </Box>

    <Box>
      <Typography
        sx={{
          fontFamily: "Poppins, sans-serif",
          fontSize: "18px",
          fontWeight: 600,
          marginBottom: 2,
        }}
      >
        Total Number Of Contacts: {userData.noOfContacts}
      </Typography>

      {plansData.purchasedPlans.length === 0 ? (
        <Typography sx={{ fontFamily: "Poppins, sans-serif", fontSize: "16px" }}>
          No plans purchased yet.
        </Typography>
      ) : (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 3,
          }}
        >
          {plansData.PurchasedPlans.map((plan) => (
            <Paper
              key={plan.planId}
              elevation={5}
              sx={{
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                borderRadius: "12px",
                width: "280px",
                minHeight: "200px",
                backgroundColor: "#FFFFFF",
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "20px",
                  color: "#2C3E50",
                  fontWeight: 600,
                  marginBottom: "8px",
                }}
              >
                {plan.name}
              </Typography>
              <Typography sx={{ fontSize: "16px", marginBottom: "4px" }}>
                <strong>Discounted Price:</strong> ${plan.discountedPrice}
              </Typography>
              <Typography sx={{ fontSize: "16px", marginBottom: "4px" }}>
                <strong>Hours:</strong> {plan.contacts}
              </Typography>
              <Typography sx={{ fontSize: "14px", color: "#7F8C8D" }}>
                <strong>Purchase Date:</strong>{" "}
                {new Date(plan.purchaseDate).toLocaleString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "numeric",
                  minute: "numeric",
                  hour12: true,
                })}
              </Typography>
            </Paper>
          ))}
        </Box>
      )} 
    </Box>
  </Box>
  );
};

export default PurchasedPlansSeller;
