import { Box, Paper, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { fonts, size, colors } from "../ColorFont/color";
import { url } from "../ConstUrl/Url";

const PurchasedPlans = ({ userData }) => {
  const userId = userData?._id;
  const [plansData, setPlansData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) {
      const fetchPurchasedPlans = async () => {
        try {
          const response = await fetch(
            `${url}/api/users/${userId}/purchased-plans`
          );
          if (!response.ok) {
            throw new Error("Failed to fetch purchased plans details");
          }
          const data = await response.json();
          setPlansData(data);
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
          fontFamily: fonts.poppins,
          fontSize: size.title,
          color: colors.primary_dark,
          fontWeight: 600,
        }}
      >
        Purchased Plans
      </Typography>
    </Box>
  
    <Box>
      <Typography
        sx={{
          fontFamily: fonts.poppins,
          fontSize: size.text,
          fontWeight: 600,
          marginBottom: 2,
        }}
      >
        Total Number Of Contacts: {userData.noOfContacts}
      </Typography>
  
      {plansData.purchasedPlans.length === 0 ? (
        <Typography sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}>
          No plans purchased yet.
        </Typography>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column", // Stack cards one below another
            width: "100%",
            gap: 2,
          }}
        >
          {plansData.purchasedPlans.map((plan) => (
            <Box key={plan.planId} sx={{ width: "100%" }}>
              <Paper
                elevation={5}
                sx={{
                  paddingY: 2,
                  paddingX: 4,
                  display: "flex",
                  flexDirection: "row", // Arrange items in one line
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderRadius: 4,
                  width: "100%", // Make the card full width
                  whiteSpace: "nowrap", // Prevent text wrapping
                  overflow: "hidden", // Hide overflow content
                  textOverflow: "ellipsis", // Show "..." if text overflows
                }}
              >
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.title,
                    color: colors.primary_dark,
                    fontWeight: 600,
                    flexShrink: 0, // Prevents text from shrinking
                  }}
                >
                  {plan.name}
                </Typography>
                <Typography sx={{ fontFamily: fonts.poppins, fontSize: size.text }}>
                <Typography sx={{fontFamily:fonts.poppins, fontWeight:600}}>  Discounted Price</Typography> ${plan.discountedPrice}
                </Typography>
                <Typography sx={{ fontFamily: fonts.poppins, fontSize: size.text }}>
                 <Typography sx={{fontFamily:fonts.poppins, fontWeight:600}}> Contacts</Typography> {plan.contacts}
                </Typography>
                <Typography sx={{ fontFamily: fonts.poppins, fontSize: size.text }}>
                 <Typography sx={{fontFamily:fonts.poppins, fontWeight:600 }}> Purchase Date</Typography>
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
            </Box>
          ))}
        </Box>
      )}
    </Box>
  </Box>
  );
};

export default PurchasedPlans;
