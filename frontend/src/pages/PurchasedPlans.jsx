import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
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
          <Typography
            sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
          >
            No plans purchased yet.
          </Typography>
        ) : (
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
                    Contacts
                  </TableCell>
                  <TableCell
                    sx={{ fontWeight: 600, fontFamily: fonts.poppins }}
                  >
                    Purchase Date
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {plansData.purchasedPlans.map((plan) => (
                  <TableRow key={plan.planId}>
                    <TableCell sx={{ fontFamily: fonts.poppins }}>
                      {plan.name}
                    </TableCell>
                    <TableCell sx={{ fontFamily: fonts.poppins }}>
                      ₹{plan.discountedPrice}
                    </TableCell>
                    <TableCell sx={{ fontFamily: fonts.poppins }}>
                      {plan.contacts}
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
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </Box>
  );
};

export default PurchasedPlans;
