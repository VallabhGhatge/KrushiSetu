import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { fonts, size, colors } from "../ColorFont/color";
import { url } from "../ConstUrl/Url";

const PurchasedPlansSeller = ({ userData }) => {
  const userId = userData?._id;
  const [plansData, setPlansData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) {
      const fetchPurchasedSellerPlans = async () => {
        try {
          const response = await fetch(
            `${url}/api/users/${userId}/purchased-seller-plans`
          );
          if (!response.ok) {
            throw new Error("Failed to fetch purchased seller plans details");
          }
          const data = await response.json();
          setPlansData(data);
          setLoading(false);
          console.log("datadskm,fkdm");
        } catch (err) {
          console.error(err);
          setError(err.message);
          setLoading(false);
        }
      };

      fetchPurchasedSellerPlans();
    }
  }, [userId, userData]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <Box sx={{ margin: "14px" }}>
      <Box sx={{ marginBottom: 5 }}>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.title,
            color: colors.primary_dark,
            fontWeight: 600,
          }}
        >
          Purchased Seller Plans
        </Typography>
      </Box>

      <Box>
        {plansData.purchasedSellerPlans.length === 0 ? (
          <Typography
            sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
          >
            No seller plans purchased yet.
          </Typography>
        ) : (
          <>
          <Box sx={{display:'flex', flexDirection:'row', justifyContent:'flex-end'}}>
             <Typography
              sx={{
                mb: 3, // Adjusted spacing for a cleaner look
                fontFamily: "Poppins, sans-serif",
                fontWeight: 700, // Slightly lighter than before for elegance
                fontSize: "18px", // Increased for better readability
                color: "#fff",
                textTransform: "capitalize",
                letterSpacing: "1px",
                padding: "12px 24px", // More natural padding
                background: "linear-gradient(135deg, #4c67ff 0%, #8b53ff 100%)", // Softer transition for a premium look
                borderRadius: "20px", // Rounded but not excessive
                boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)", // Subtle but effective
                display: "inline-flex", // Ensures alignment and flexibility
                alignItems: "center", // Centers the text properly
                justifyContent: "center",
                maxWidth: "fit-content",
                textAlign: "center",
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  transform: "translateY(-2px)", // Slight lift instead of zoom
                  background:
                    "linear-gradient(135deg, #8b53ff 0%, #4c67ff 100%)", // Reversed gradient for a sleek effect
                  boxShadow: "0 12px 30px rgba(0, 0, 0, 0.15)", // Slightly deeper shadow
                },
              }}
            >
              Sponsored Hours Remaining: {userData.sponseredHours}
            </Typography>
          </Box>
           

            <TableContainer
              component={Paper}
              elevation={2}
              sx={{ borderRadius: 4 }}
            >
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell
                      sx={{ fontWeight: 600, fontFamily: fonts.poppins }}
                    >
                      Plan Name
                    </TableCell>
                    <TableCell
                      sx={{ fontWeight: 600, fontFamily: fonts.poppins }}
                    >
                      Discounted Price
                    </TableCell>
                    <TableCell
                      sx={{ fontWeight: 600, fontFamily: fonts.poppins }}
                    >
                      Sponsored Hours
                    </TableCell>
                    <TableCell
                      sx={{ fontWeight: 600, fontFamily: fonts.poppins }}
                    >
                      Purchase Date
                    </TableCell>
                    {/* <TableCell
                    sx={{ fontWeight: 600, fontFamily: fonts.poppins }}
                  >
                    Expiry Date
                  </TableCell> */}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {plansData.purchasedSellerPlans.map((plan) => (
                    <TableRow key={plan.planId}>
                      <TableCell sx={{ fontFamily: fonts.poppins }}>
                        {plan.name}
                      </TableCell>
                      <TableCell sx={{ fontFamily: fonts.poppins }}>
                        ${plan.discountedPrice}
                      </TableCell>
                      <TableCell sx={{ fontFamily: fonts.poppins }}>
                        {plan.sponseredHrs}
                      </TableCell>
                      <TableCell sx={{ fontFamily: fonts.poppins }}>
                        {new Date(plan.purchaseDate).toLocaleString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "numeric",
                          minute: "numeric",
                          hour12: true,
                        })}
                      </TableCell>
                      {/* <TableCell sx={{ fontFamily: fonts.poppins }}>
                      {new Date(plan.sellerPlanExpiryDate).toLocaleString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "numeric",
                          minute: "numeric",
                          hour12: true,
                        }
                      )}
                    </TableCell> */}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}
      </Box>
    </Box>
  );
};

export default PurchasedPlansSeller;
