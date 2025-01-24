import React, { useEffect, useRef, useState } from "react";
import { Box, Paper, Typography, Button, Skeleton } from "@mui/material";
import { CurrencyRupee } from "@mui/icons-material";
import SellIcon from "@mui/icons-material/Sell";
import { colors, fonts, size } from "../ColorFont/color";
import PurchasedPlans from "./PurchasedPlans";

const PlansPricing = ({ userData, setUserData }) => {
  const role = userData?.role;

  const [plans, setPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isBuyer, setIsBuyer] = useState(false);
  const [isSeller, setIsSeller] = useState(false);
  const userDataRef = useRef(userData);
  const [loading, setLoading] = useState(true); // State to handle loading state
  const [error, setError] = useState(null); // State to handle error

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/users/seller");
        if (!response.ok) {
          throw new Error("Failed to fetch sellers");
        }
        const data = await response.json();
        setPlans(data); // Update the sellers state with the fetched data
      } catch (error) {
        setError(error.message); // Set error message if something goes wrong
      } finally {
        setLoading(false); // Set loading to false after the request completes
      }
    };

    fetchPlans();
  }, []);

  useEffect(() => {
    if (role == "Buyer") {
      setIsBuyer(true);
    } else if (role == "Seller") {
      setIsSeller(true);
    } else {
      setIsBuyer(true);
    }

    const fetchPlans = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/plans");
        const data = await response.json();
        setPlans(data);
      } catch (error) {
        console.error("Error fetching plans:", error);
      }
    };

    const fetchUserData = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/user/${userData?._id}`
        );
        const data = await response.json();
        userDataRef.current = data;
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchPlans();
    fetchUserData();
  }, [userData]); // Add noOfContacts to the dependency array

  const handleChoosePlan = (plan) => {
    setSelectedPlan(plan);
    setIsPopupOpen(true);
  };

  const PaymentPopup = ({ plan, onClose, onPayNow }) => {
    const handlePayNow = async () => {
      const userId = userData?._id;
      const planId = plan._id;

      try {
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

          // Update the userData with the new number of contacts and purchased plans
          setUserData(data.user);
        } else {
          const errorData = await response.json();
          console.error("Failed to purchase the plan:", errorData);
          alert("Failed to purchase the plan.");
        }
      } catch (error) {
        console.error("Error purchasing plan:", error);
        alert("An error occurred while purchasing the plan.");
      }
    };

    if (error) {
      return <div>Error: {error}</div>;
    }

    return (
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(95, 90, 90, 0.42)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000,
        }}
      >
        <Paper
          sx={{
            padding: 4,
            width: "25%",
            borderRadius: 5,
            background: colors.background3,
            marginLeft: 20,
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
            <CurrencyRupee sx={{ color: colors.primary_dark }} />
            {plan.discountedPrice}
            <Typography sx={{ fontFamily: fonts.poppins }}>/Month</Typography>
          </Typography>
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
              onClick={handlePayNow}
            >
              Pay Now
            </Button>
          </Box>
          <Button sx={{ marginTop: 2, width: "100%" }} onClick={onClose}>
            Close
          </Button>
        </Paper>
      </Box>
    );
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
                fontSize: size.label,
                fontWeight: 500,
                marginBottom: 4,
                color: colors.primary_dark,
              }}
            >
              Get started in complete confidence. Our 30-day money-back
              guarantee means it's risk-free.
            </Typography>
            {/* display firstname of user from userData
            <Typography>
              no of contacts left : {userData?.noOfContacts}
            </Typography> */}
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
            {plans.map((plan) => (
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
                    fontSize: size.title,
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
                      fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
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
                    onClick={() => handleChoosePlan(plan)}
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
          {isPopupOpen && selectedPlan && (
            <PaymentPopup
              plan={selectedPlan}
              onClose={() => setIsPopupOpen(false)}
              onPayNow={() => {}}
            />
          )}
        </Box>
      )}

      {isSeller && (
        <Box sx={{ margin: "20px" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: 35,
                color: colors.primary_dark,
                fontWeight: 600,
              }}
            >
              Pick your perfect plan
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              marginTop: 5,
            }}
          >
            <Typography
              sx={{ fontFamily: fonts.poppins, fontSize: size.label }}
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
              // margin: 4,
              marginTop: 5,
            }}
          >
            <Paper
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
                    fontSize: size.title,
                    fontWeight: 600,
                    marginBottom: 3,
                    color: colors.primary_dark,
                  }}
                >
                  Basic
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
                      fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.primary_dark,
                    }}
                  >
                    Number of Hours 24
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
                  499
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
                    299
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
                  199/mo when you renew
                </Typography>
              </Paper>

              <Paper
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
                    fontSize: size.title,
                    fontWeight: 600,
                    marginBottom: 3,
                    color: colors.primary_dark,
                  }}
                >
                  Basic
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
                      fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.primary_dark,
                    }}
                  >
                    Number of Hours 24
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
                  499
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
                    299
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
                  199/mo when you renew
                </Typography>
              </Paper>

              <Paper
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
                    fontSize: size.title,
                    fontWeight: 600,
                    marginBottom: 3,
                    color: colors.primary_dark,
                  }}
                >
                  Basic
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
                      fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.primary_dark,
                    }}
                  >
                    Number of Hours 24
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
                  499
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
                    299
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
                  199/mo when you renew
                </Typography>
              </Paper>
          </Box>
        </Box>
      )}
    </>
  );
};

export default PlansPricing;
