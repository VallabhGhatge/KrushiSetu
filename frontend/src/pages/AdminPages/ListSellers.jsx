import {
  Avatar,
  Box,
  Paper,
  Skeleton,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { colors, fonts, size } from "../../ColorFont/color";
import EditHrsPopup from "./EditHrsPopup";

const ListSellers = () => {
  const [sellers, setSellers] = useState([]); // State to store the list of sellers
  const [loading, setLoading] = useState(true); // State to handle loading state
  const [error, setError] = useState(null); // State to handle errors
  const [plots, setPlots] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedSellerId, setSelectedSellerId] = useState(null);
  const [username, setUsername] = useState([]);

  const [newNoOfContacts, setNewNoOfContacts] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const [openEditHrsPopup, setOpenEditHrsPopup] = useState(false);

  const [openPlansHistory, setOpenPlansHistory] = useState(false);
  const [sellerPlanPurchaseHistory, setSellerPlanPurchaseHistory] = useState(
    []
  );
  const handleEditHrs = async (sellerId, hrs) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/users/edit-hrs/${sellerId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sponseredHours: hrs,
          }),
        }
      );
      if (!response.ok) {
        throw new Error("Failed to edit hours");
      }
      alert("Hours updated successfully!");
      refetchSellers(); // Refetch sellers data after editing hours
    } catch (error) {
      console.error(error);
    }
  };

  const handleViewPlansHistory = async (sellerId) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/users/${sellerId}/seller-plan-purchase-history`
      );
      const data = await response.json();
      const sellerPlanPurchaseHistory = data.sellerPlanPurchaseHistory;

      // Display the seller plan purchase history in a dialog or table
      setOpenPlansHistory(true);
      setSellerPlanPurchaseHistory(sellerPlanPurchaseHistory);
    } catch (error) {
      console.error(error);
    }
  };

  const handleEditHrsClick = (sellerId) => {
    setSelectedSellerId(sellerId);
    setOpenEditHrsPopup(true);
  };
  const refetchSellers = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/users/seller");
      if (!response.ok) {
        throw new Error("Failed to fetch sellers");
      }
      const data = await response.json();
      setSellers(data); // Update the sellers state with the fetched data
    } catch (error) {
      setError(error.message); // Set error message if something goes wrong
    }
  };
  // Fetch sellers from the backend
  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/users/seller");
        if (!response.ok) {
          throw new Error("Failed to fetch sellers");
        }
        const data = await response.json();
        setSellers(data); // Update the sellers state with the fetched data
      } catch (error) {
        setError(error.message); // Set error message if something goes wrong
      } finally {
        setLoading(false); // Set loading to false after the request completes
      }
    };

    fetchSellers();
  }, []);

  const handleViewPlots = async (sellerId) => {
    setSelectedSellerId(sellerId);
    setOpen(true);
    try {
      const response = await fetch(
        `http://localhost:5000/api/users/get-user-by-id/${sellerId}`
      );
      const data = await response.json();
      const plots = data.plotsAdded;
      setUsername(data.firstName);
      setPlots(plots);
    } catch (error) {
      console.error(error);
    }
  };

  // Display loading state
  if (loading) {
    return (
      <Box sx={{ margin: "20px" }}>
        <Skeleton
          variant="text"
          sx={{ width: 300, height: 40, marginBottom: 5 }}
        />

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <Box
            sx={{
              width: "28%",
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Paper
              elevation={4}
              sx={{
                padding: 2,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Skeleton variant="circular" sx={{ width: 50, height: 50 }} />
              <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
              <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
              <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
              <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
            </Paper>

            <Paper
              elevation={4}
              sx={{
                padding: 2,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Skeleton variant="circular" sx={{ width: 50, height: 50 }} />
              <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
              <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
              <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
              <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
            </Paper>

            <Paper
              elevation={4}
              sx={{
                padding: 2,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Skeleton variant="circular" sx={{ width: 50, height: 50 }} />
              <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
              <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
              <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
              <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
            </Paper>
          </Box>
        </Box>
      </Box>
    );
  }

  // Display error message if there's an error
  if (error) {
    return <div>Error: {error}</div>;
  }

  // Display the list of sellers
  return (
    <Box sx={{ background: colors.background3 }}>
      <Box sx={{ margin: "20px" }}>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.title,
            color: colors.primary_dark,
            fontWeight: 600,
            marginBottom: 4,
          }}
        >
          Seller Lists
        </Typography>
        {sellers.length > 0 ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            {sellers.map((seller) => (
              <Box key={seller._id} sx={{ width: "25%" }}>
                <Paper
                  elevation={4}
                  sx={{
                    padding: 2,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    // backgroundImage:colors.button1,
                    borderRadius: 3,
                  }}
                >
                  <Avatar sx={{ marginBottom: 1, width: 80, height: 80 }} />
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.subtitle,
                      color: colors.primary_dark,
                      marginBottom: 1,
                      fontWeight: 600,
                    }}
                  >
                    {seller.firstName} {seller.lastName}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.formLabel,
                      marginBottom: 1,
                    }}
                  >
                    {seller.email}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.formLabel,
                      marginBottom: 1,
                    }}
                  >
                    {seller.phoneNumber}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.formLabel,
                      marginBottom: 1,
                    }}
                  >
                    {seller.state}, {seller.country}
                  </Typography>
                  <p>hrs left : {seller.sponseredHours}</p>

                  <button onClick={() => handleViewPlots(seller._id)}>
                    View Plots
                  </button>
                  <button onClick={() => handleEditHrsClick(seller._id)}>
                    Edit Hrs
                  </button>
                  <button onClick={() => handleViewPlansHistory(seller._id)}>
                    view plans history
                  </button>
                </Paper>
              </Box>
            ))}
          </Box>
        ) : (
          <Typography>No sellers found.</Typography>
        )}
      </Box>
      <Dialog
        open={openPlansHistory}
        onClose={() => setOpenPlansHistory(false)}
      >
        <DialogTitle>Seller Plan Purchase History</DialogTitle>
        <DialogContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Plan Name</TableCell>
                <TableCell>Original Price</TableCell>
                <TableCell>Discounted Price</TableCell>
                <TableCell>Sponsored Hours</TableCell>
                <TableCell>Purchase Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sellerPlanPurchaseHistory.map((plan) => (
                <TableRow key={plan.planId}>
                  <TableCell>{plan.name}</TableCell>
                  <TableCell>{plan.originalPrice}</TableCell>
                  <TableCell>{plan.discountedPrice}</TableCell>
                  <TableCell>{plan.sponseredHrs}</TableCell>
                  <TableCell>{plan.purchaseDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenPlansHistory(false)}>Close</Button>
        </DialogActions>
      </Dialog>{" "}
      <EditHrsPopup
        open={openEditHrsPopup}
        onClose={() => {
          setOpenEditHrsPopup(false);
          refetchSellers();
        }}
        selectedSellerId={selectedSellerId}
        handleEditHrs={handleEditHrs}
      />
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Plots Added by {username}</DialogTitle>
        <DialogContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Category</TableCell>
                <TableCell>Country</TableCell>
                <TableCell>State</TableCell>
                <TableCell>Taluka</TableCell>
                <TableCell>Village</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Photos</TableCell>
                <TableCell>Contact Number</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {plots.map((plot) => (
                <TableRow key={plot._id}>
                  <TableCell>{plot.category}</TableCell>
                  <TableCell>{plot.country}</TableCell>
                  <TableCell>{plot.state}</TableCell>
                  <TableCell>{plot.taluka}</TableCell>
                  <TableCell>{plot.village}</TableCell>
                  <TableCell>{plot.amount}</TableCell>
                  <TableCell>
                    {plot.photos.map((photo) => (
                      <img src={photo} alt="Plot Photo" />
                    ))}
                  </TableCell>
                  <TableCell>{plot.contactNumber}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ListSellers;
