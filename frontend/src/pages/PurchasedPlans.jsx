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
            `${url}/api/user/${userId}/purchased-plans-details`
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

      <Box sx={{ width: "100%" }}>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.text,
            fontWeight: 600,
            marginBottom: 2,
          }}
        >
          Total Number Of Contacts: {plansData.userContacts}
        </Typography>
        {plansData.purchasedPlans.length === 0 ? (
          <Typography
            sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
          >
            No plans purchased yet.
          </Typography>
        ) : (
          <Box
            sx={{
              display:'flex',
              justifyContent:'space-between',
              alignItems:'center',
              marginLeft:5,
              marginRight:5,
              flexWrap:'wrap',
              gap:10
            }}
          >
            {plansData.purchasedPlans.map((plan) => (
              <Box key={plan.planId}>
                <Paper
                  elevation={5}
                  sx={{
                    padding: 2,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 4,
                    gap: 1,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.title,
                      color: colors.primary_dark,
                      fontWeight: 600,
                    }}
                  >
                    {plan.name}
                  </Typography>
                  <Typography
                    sx={{ fontFamily: fonts.poppins, fontSize: size.text }}
                  >
                    Discounted Price: ${plan.discountedPrice}
                  </Typography>
                  <Typography
                    sx={{ fontFamily: fonts.poppins, fontSize: size.text }}
                  >
                    Contacts: {plan.contacts}
                  </Typography>
                  <Typography
                    sx={{ fontFamily: fonts.poppins, fontSize: size.text }}
                  >
                    Purchase Date:{" "}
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
