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
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { fonts, size, colors } from "../ColorFont/color";
import { url } from "../ConstUrl/Url";
import { useTranslation } from "react-i18next";

const PurchasedPlans = ({ userData }) => {
const { t } = useTranslation();
  const theme = useTheme();
const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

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
    <Box sx={{ margin: isMobile ? "8px" : "14px" }}>
  <Box sx={{ marginBottom: isMobile ? 3 : 5 }}>
    <Typography
      sx={{
        fontFamily: fonts.poppins,
        fontSize: isMobile ? size.subtitle : size.title,
        color: colors.primary_dark,
        fontWeight: 600,
      }}
    >
      {t("purchasedBuyerPlans")}
    </Typography>
  </Box>

  <Box>
    <Box
      sx={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        justifyContent: isMobile ? "center" : "flex-end",
        mb: isMobile ? 2 : 3,
      }}
    >
      <Typography
        sx={{
          mb: isMobile ? 1 : 3,
          fontFamily: fonts.poppins,
          fontWeight: 700,
          fontSize: isMobile ? size.smallLabel : size.text,
          color: "#fff",
          textTransform: "capitalize",
          letterSpacing: "0.5px",
          padding: isMobile ? "8px 16px" : "10px 20px",
          backgroundImage: colors.button,
          borderRadius: 2,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          maxWidth: "fit-content",
          width: isMobile ? "100%" : "auto",
          textAlign: "center",
          transition: "all 0.3s ease-in-out",
        }}
      >
        {t("noOfContactsRemaining")}: {userData.noOfContacts}
      </Typography>
    </Box>

    {plansData.purchasedPlans.length === 0 ? (
      <Box sx={{display:"flex", flexDirection:"row", justifyContent:"center", alignItems:"center", height:"60vh"}}>
                  <Typography
                  sx={{ 
                    fontFamily: fonts.poppins, 
                    fontSize: isMobile ? size.smallLabel : size.formLabel,
                    textAlign: isMobile ? "center" : "left",
                  }}
                >
                  {t("noPlansPurchased")}
                </Typography>
                </Box>
    ) : (
      <TableContainer
        component={Paper}
        elevation={isMobile ? 1 : 2}
        sx={{ 
          borderRadius: isMobile ? 2 : 4,
          overflowX: isMobile ? "auto" : "hidden",
        }}
      >
        <Table size={isMobile ? "small" : "medium"}>
          <TableHead>
            <TableRow>
              <TableCell
                sx={{ 
                  fontWeight: 600, 
                  fontFamily: fonts.poppins,
                  fontSize: isMobile ? size.smallLabel : size.formLabel,
                  padding: isMobile ? "8px" : "16px",
                }}
              >
                {t("planName")}
              </TableCell>
              <TableCell
                sx={{ 
                  fontWeight: 600, 
                  fontFamily: fonts.poppins,
                  fontSize: isMobile ? size.smallLabel : size.formLabel,
                  padding: isMobile ? "8px" : "16px",
                }}
              >
                {t("discountedPrice")}
              </TableCell>
              <TableCell
                sx={{ 
                  fontWeight: 600, 
                  fontFamily: fonts.poppins,
                  fontSize: isMobile ? size.smallLabel : size.formLabel,
                  padding: isMobile ? "8px" : "16px",
                }}
              >
                {t("noOfContacts")}
              </TableCell>
              <TableCell
                sx={{ 
                  fontWeight: 600, 
                  fontFamily: fonts.poppins,
                  fontSize: isMobile ? size.smallLabel : size.formLabel,
                  padding: isMobile ? "8px" : "16px",
                }}
              >
                Purchase Date
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {plansData.purchasedPlans.map((plan) => (
              <TableRow key={plan.planId}>
                <TableCell 
                  sx={{ 
                    fontFamily: fonts.poppins,
                    fontSize: isMobile ? size.smallLabel : size.formLabel,
                    padding: isMobile ? "8px" : "16px",
                  }}
                >
                  {plan.name}
                </TableCell>
                <TableCell 
                  sx={{ 
                    fontFamily: fonts.poppins,
                    fontSize: isMobile ? size.smallLabel : size.formLabel,
                    padding: isMobile ? "8px" : "16px",
                  }}
                >
                  ₹{plan.discountedPrice}
                </TableCell>
                <TableCell 
                  sx={{ 
                    fontFamily: fonts.poppins,
                    fontSize: isMobile ? size.smallLabel : size.formLabel,
                    padding: isMobile ? "8px" : "16px",
                  }}
                >
                  {plan.contacts}
                </TableCell>
                <TableCell 
                  sx={{ 
                    fontFamily: fonts.poppins,
                    fontSize: isMobile ? size.smallLabel : size.formLabel,
                    padding: isMobile ? "8px" : "16px",
                  }}
                >
                  {new Date(plan.purchaseDate).toLocaleString("en-US", {
                    year: "numeric",
                    month: "short",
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
