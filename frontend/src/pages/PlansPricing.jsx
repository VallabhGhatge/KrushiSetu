import React, { useEffect, useRef, useState } from "react";
import { Box, Paper, Typography, Button, Skeleton } from "@mui/material";
import { CurrencyRupee } from "@mui/icons-material";
import SellIcon from "@mui/icons-material/Sell";
import { colors, fonts, size } from "../ColorFont/color";
import PurchasedPlans from "./PurchasedPlans";
import PaymentPopup from "./PaymentPops/PaymentPopup";

const PlansPricing = ({ userData, setUserData }) => {
  const role = userData?.role;

  const [buyerPlans, setBuyerPlans] = useState([]);
  const [sellerPlans, setSellerPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isBuyer, setIsBuyer] = useState(false);
  const [isSeller, setIsSeller] = useState(false);
  const userDataRef = useRef(userData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBuyerPlans = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/plans");
        const data = await response.json();
        setBuyerPlans(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    const fetchSellerPlans = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/get-seller-plans"
        );
        const data = await response.json();
        setSellerPlans(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBuyerPlans();
    fetchSellerPlans();
  }, []);

  useEffect(() => {
    if (role === "Buyer") {
      setIsBuyer(true);
    } else if (role === "Seller") {
      setIsSeller(true);
    } else {
      setIsBuyer(true);
    }
  }, [role]);

  const handleChoosePlan = (plan, type) => {
    setSelectedPlan(plan);
    setIsPopupOpen(true);
  };

  const handleChoosePlanBuyer = (plan) => {
    handleChoosePlan(plan, "buyer");
  };

  const handleChoosePlanSeller = (plan) => {
    handleChoosePlan(plan, "seller");
  };

  const handlePayNow = async (plan, type) => {
    try {
      const userId = userData?._id;
      const planId = plan._id;

      if (type === "buyer") {
        const response = await fetch("http://localhost:5000/api/buy-plan", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId, planId }),
        });

        if (response.ok) {
          const data = await response.json();
          console.log("Plan purchase response:", data);
          alert("Plan purchased successfully!");

          setIsPopupOpen(false);

          // Update the userData with the new sponsored hours and purchased plans
          // setUserData(data.user);
        } else {
          const errorData = await response.json();
          console.error("Failed to purchase the plan:", errorData);
          alert("Failed to purchase the plan.");
        }
      } else if (type === "seller") {
        const response = await fetch(
          "http://localhost:5000/api/buy-seller-plan",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              userId: userData._id,
              planId: plan._id,
            }),
          }
        );
        const data = await response.json();
        console.log("Plan purchase response:", data);
        alert("Plan purchased successfully!");

        setIsPopupOpen(false);
      }
    } catch (error) {
      console.error("Error purchasing plan:", error);
      alert("An error occurred while purchasing the plan.");
    }
  };

  return (
    <>
      {isBuyer && (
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
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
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
              Get started in complete confidence. Our 30-day money-back
              guarantee means it's risk-free.
            </Typography>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 3,
              margin: 4,
              marginTop: 5,
            }}
          >
            {buyerPlans.map((plan) => (
              <Paper
                key={plan._id}
                sx={{
                  padding: 4,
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
                    onClick={() => handleChoosePlanBuyer(plan)}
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
      )}

      {isSeller && (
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
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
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
              Get started in complete confidence. Our 30-day money-back
              guarantee means it's risk-free.
            </Typography>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 3,
              margin: 4,
              marginTop: 5,
            }}
          >
            {sellerPlans.map((plan) => (
              <Paper
                key={plan._id}
                sx={{
                  padding: 4,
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
                    Sponsored Hours: {plan.sponseredHrs}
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
                    onClick={() => handleChoosePlanSeller(plan)}
                  >
                    Choose plan
                  </Button>
                </Box>
              </Paper>
            ))}
          </Box>
        </Box>
      )}

      {isPopupOpen && selectedPlan && (
        <PaymentPopup
          plan={selectedPlan}
          onClose={() => setIsPopupOpen(false)}
          onPayNow={() =>
            handlePayNow(selectedPlan, isBuyer ? "buyer" : "seller")
          }
          userData={userData}
        />
      )}
    </>
  );
};

export default PlansPricing;
