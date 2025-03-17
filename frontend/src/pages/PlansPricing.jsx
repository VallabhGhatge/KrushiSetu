import React, { lazy, useEffect, useRef, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Skeleton,
  DialogContent,
  Dialog,
  IconButton,
} from "@mui/material";
import { Close, CurrencyRupee } from "@mui/icons-material";
import SellIcon from "@mui/icons-material/Sell";
import { colors, fonts, size } from "../ColorFont/color";
import PurchasedPlans from "./PurchasedPlans";
import PaymentPopup from "./PaymentPops/PaymentPopup";
import { url } from "../ConstUrl/Url";
import SignUp from "../auth/SignUp";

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
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fetchBuyerPlans = async () => {
      try {
        const response = await fetch(`${url}/api/plans`);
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
        const response = await fetch(`${url}/api/get-seller-plans`);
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
  }, [role, isPopupOpen]);

  const handleChoosePlan = (plan, type) => {
    setSelectedPlan(plan);
    setIsPopupOpen(true);
  };

  const handleChoosePlanBuyer = (plan) => {
    if (!userData) {
      handleOpen();
    } else {
      handleChoosePlan(plan, "buyer");
    }
  };
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const handleChoosePlanSeller = (plan) => {
    if (!userData) {
      alert("log in first");
    } else {
      handleChoosePlan(plan, "seller");
    }
  };

  const handlePayNow = async (plan, type) => {
    try {
      const userId = userData?._id;
      const planId = plan._id;

      if (type === "buyer") {
        const response = await fetch(`${url}/api/buy-plan`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId, planId }),
        });

        if (response.ok) {
          const data = await response.json();
          setUserData(data.user);
        } else {
          const errorData = await response.json();
          console.error("Failed to purchase the plan:", errorData);
          alert("Failed to purchase the plan.");
        }
      } else if (type === "seller") {
        const response = await fetch(`${url}/api/buy-seller-plan`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: userData._id,
            planId: plan._id,
          }),
        });
        const data = await response.json();

        setUserData(data.user);
      }
    } catch (error) {
      console.error("Error purchasing plan:", error);
      alert("An error occurred while purchasing the plan.");
    }
  };

  return (
    <Box
      sx={{ background: colors.background3, minHeight: "100vh", width: "100%" }}
    >
      {isBuyer && (
        <Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "14px",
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
                fontSize: size.text,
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
              display: "flex",
              // gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 5,
              marginTop: 5,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {buyerPlans.map((plan) => (
              <Paper
                key={plan._id}
                sx={{
                  padding: 2,
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 5,
                  border: "1px solid green",
                  background: colors.background3,
                  boxShadow: 10,
                  width: "30%",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: 30,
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
                      fontSize: 20,
                      fontFamily: fonts.poppins,
                      color:colors.dark
                    }}
                  >
                    Number of Contacts{" "}
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: fonts.poppins,
                        fontWeight: 600,
                        fontSize: 22,
                        color: colors.primary_dark,
                      }}
                    >
                      {plan.contacts}
                    </Typography>
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 25,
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
                    ₹{plan.discountedPrice}
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        textDecoration: "line-through",
                        color: "gray",
                        fontSize: size.formLabel,
                      }}
                    >
                      ₹{plan.originalPrice}
                      {/* <SellIcon sx={{ width: 15 }} /> */}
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
                      fontFamily: fonts.poppins,
                      padding: "8px 20px",
                      fontSize: size.formLabel,
                      textTransform: "none",
                      color:colors.light
                    }}
                    onClick={() => handleChoosePlanBuyer(plan)}
                  >
                    Choose plan
                  </Button>
                </Box>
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
              padding:'14px'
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
              display: "flex",
              // gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 5,
              marginTop: 5,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {sellerPlans.map((plan) => (
              <Paper
                key={plan._id}
                sx={{
                  padding: 2,
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 5,
                  border: "1px solid green",
                  background: colors.background3,
                  boxShadow: 10,
                  width: "30%",
                  // alignItems:'center',
                  // justifyContent:'center'
                }}
              >
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: 30,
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
                      fontSize: 20,
                      fontWeight: 500,
                      fontFamily: fonts.poppins,
                      color:colors.dark
                    }}
                  >
                    Sponsored Hours:{" "}
                    <Typography
                      component="span"
                      sx={{
                        color: colors.primary_dark,
                        fontFamily: fonts.poppins,
                        fontWeight: 600,
                        fontSize: 22,
                      }}
                    >
                      {plan.sponseredHrs}
                    </Typography>
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 25,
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
                    ₹{plan.discountedPrice}
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        textDecoration: "line-through",
                        color: "gray",
                        fontSize: size.formLabel,
                      }}
                    >
                      ₹{plan.originalPrice}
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
                      padding: "8px 20px",
                      fontSize: size.formLabel,
                      textTransform: "none",
                      color:colors.light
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
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth={false}
        PaperProps={{
          sx: {
            width: { xs: "90%", sm: "70%", md: "50%" }, // Responsive width
            maxWidth: "600px", // Limits width on larger screens
            height: "auto", // Auto height adjustment
            maxHeight: "90vh", // Prevent overflow on tall screens
            margin: "auto",
            overflow: "auto", // Enables scroll if content overflows
            borderRadius: 5,
            position: "relative", // Needed for absolute positioning of the close button
          },
        }}
      >
        {/* Close Icon Button */}
        <IconButton
          aria-label="close"
          onClick={handleClose} // Close the dialog on click
          sx={{
            position: "absolute", // Position the button absolutely
            right: 10, // Distance from the right edge
            top: 10, // Distance from the top edge
            zIndex: 1, // Ensure it's above other content
            color: "gray", // Customize the icon color
            "&:hover": {
              backgroundColor: "rgba(0, 0, 0, 0.04)", // Hover effect
            },
          }}
        >
          <Close />
        </IconButton>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            marginTop: 5,
          }}
        >
          <img src="KrushiSetu.png" alt="logo" style={{ width: 200 }} />
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontWeight: 600,
              fontSize: 30,
              color: colors.primary_dark,
            }}
          >
            Welcome to KrushiSetu
          </Typography>
          <Typography
            sx={{ fontFamily: fonts.poppins, fontSize: size.subtitle }}
          >
            Bridge Between Farmers and Exporter
          </Typography>
        </Box>

        <DialogContent sx={{ overflowY: "auto", maxHeight: "70vh" }}>
          <SignUp /> {/* Render Signup inside popup */}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default PlansPricing;
