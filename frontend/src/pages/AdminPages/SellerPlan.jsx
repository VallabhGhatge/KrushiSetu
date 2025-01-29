import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  Grid,
  IconButton,
  Popper,
  Fade,
  Skeleton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import AddIcon from "@mui/icons-material/Add";
import CachedIcon from "@mui/icons-material/Cached";
import { fonts, size, colors } from "../../ColorFont/color";
import Popup from "reactjs-popup";

const SellerPlan = () => {
  const [plans, setPlans] = useState([]);
  const [editingPlan, setEditingPlan] = useState(null);
  const [loading, setLoading] = useState(true); // State to handle loading state
  const [error, setError] = useState(null); // State to handle error
  const [isOpen, setIsOpen] = useState(false);
  const [newPlan, setNewPlan] = useState({
    name: "",
    originalPrice: "",
    discountedPrice: "",
    renewalPrice: "",
    sponseredHrs: "",
  });

  const updateFormRef = useRef(null);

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

  // Fetch all plans
  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/get-seller-plans"
      );
      const data = await response.json();
      setPlans(data);
    } catch (error) {
      console.error("Error fetching plans:", error);
    }
  };

  // Handle editing a plan
  const handleEdit = (plan) => {
    setIsOpen(true);
    setEditingPlan({ ...plan });
    setTimeout(() => {
      updateFormRef.current.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingPlan({ ...editingPlan, [name]: value });
  };

  const handleSave = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/update-seller-plans/${editingPlan._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(editingPlan),
        }
      );

      if (response.ok) {
        fetchPlans();
        setEditingPlan(null);
      }
    } catch (error) {
      console.error("Error updating plan:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/delete-seller-plans/${id}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        fetchPlans();
      }
    } catch (error) {
      console.error("Error deleting plan:", error);
    }
  };

  //  input change for new plan
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewPlan({ ...newPlan, [name]: value });
  };

  //  adding a new plan
  const handleAdd = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/add-seller-plans",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newPlan),
        }
      );

      if (response.ok) {
        fetchPlans();
        setNewPlan({
          name: "",
          originalPrice: "",
          discountedPrice: "",
          renewalPrice: "",
          sponseredHrs: "",
        });
      }
    } catch (error) {
      console.error("Error adding plan:", error);
    }
  };

  if (loading) {
    return (
      <Box sx={{ margin: "20px" }}>
        <Skeleton variant="text" sx={{ widows: 300, height: 40 }} />
        <Paper sx={{ padding: "20px", marginTop: 2 }}>
          <Skeleton variant="text" sx={{ widows: 200, height: 40 }} />
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Skeleton variant="text" sx={{ widows: 300, height: 50 }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Skeleton variant="text" sx={{ widows: 300, height: 50 }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Skeleton variant="text" sx={{ widows: 300, height: 50 }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Skeleton variant="text" sx={{ widows: 300, height: 50 }} />
            </Grid>
            <Grid item xs={12}>
              <Skeleton variant="text" sx={{ widows: 600, height: 50 }} />
            </Grid>
            <Grid
              item
              xs={12}
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "flex-end",
                alignItems: "center",
              }}
            >
              <Button>
                <Skeleton variant="text" sx={{ widows: 100, height: 50 }} />
              </Button>
            </Grid>
          </Grid>
        </Paper>

        <Paper
          sx={{
            padding: 2,
            marginTop: 2,
            marginTop: 8,
          }}
        >
          <Skeleton variant="text" sx={{ widows: 200, height: 40 }} />

          {plans.map((plan) => (
            <Box key={plan._id} sx={{ marginBottom: 2, padding: 2 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Skeleton variant="text" sx={{ widows: 200, height: 40 }} />
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <Box>
                  <Skeleton variant="text" sx={{ widows: 200, height: 40 }} />

                  <Skeleton variant="text" sx={{ widows: 200, height: 40 }} />
                </Box>

                <Box>
                  <Skeleton variant="text" sx={{ widows: 200, height: 40 }} />

                  <Skeleton variant="text" sx={{ widows: 200, height: 40 }} />
                </Box>
              </Box>
            </Box>
          ))}
        </Paper>

        {editingPlan && (
          <Paper ref={updateFormRef} sx={{ padding: 2, marginTop: 2 }}>
            <Skeleton variant="text" sx={{ widows: 250, height: 40 }} />
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Skeleton variant="text" sx={{ widows: 300, height: 50 }} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Skeleton variant="text" sx={{ widows: 300, height: 50 }} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Skeleton variant="text" sx={{ widows: 300, height: 50 }} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Skeleton variant="text" sx={{ widows: 300, height: 50 }} />
              </Grid>
              <Grid item xs={12}>
                <Skeleton variant="text" sx={{ widows: 600, height: 50 }} />
              </Grid>
              <Grid
                item
                xs={12}
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "flex-end",
                  alignItems: "center",
                }}
              >
                <Button>
                  <Skeleton variant="text" sx={{ widows: 100, height: 50 }} />
                </Button>
              </Grid>
            </Grid>
          </Paper>
        )}
      </Box>
    );
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <Box sx={{ margin: "20px" }}>
      <Typography
        sx={{
          fontFamily: fonts.poppins,
          fontWeight: 600,
          fontSize: size.title,
          color: colors.primary_dark,
        }}
      >
        Manage Plans For Seller
      </Typography>
      <Paper sx={{ padding: "20px", marginTop: 2, border: "1px solid gray" }}>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.subtitle,
            color: colors.primary_dark,
            marginBottom: 2,
          }}
        >
          Add New Plan
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              label="Plan Name"
              name="name"
              value={newPlan.name}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              label="Original Price"
              name="originalPrice"
              value={newPlan.originalPrice}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              label="Discounted Price"
              name="discountedPrice"
              value={newPlan.discountedPrice}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              label="Renewal Price"
              name="renewalPrice"
              value={newPlan.renewalPrice}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              size="small"
              label="sponseredHrs"
              name="sponseredHrs"
              value={newPlan.sponseredHrs}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid
            item
            xs={12}
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <Button
              variant="contained"
              color="primary"
              onClick={handleAdd}
              startIcon={<AddIcon />}
              sx={{ fontFamily: fonts.poppins, backgroundImage: colors.button }}
            >
              Add Plan
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Paper
        sx={{
          padding: 2,
          marginTop: 2,
          border: "1px solid gray",
          marginTop: 8,
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.subtitle,
            color: colors.primary_dark,
            marginBottom: 2,
          }}
        >
          Existing Plans
        </Typography>
        {plans.map((plan) => (
          <Box
            key={plan._id}
            sx={{ marginBottom: 2, padding: 2, border: "1px solid #ccc" }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{ fontFamily: fonts.poppins, fontSize: size.subtitle }}
              >
                {plan.name}
              </Typography>
              <Box>
                <Popup
                  open={isOpen}
                  onClose={() => setIsOpen(false)}
                  modal
                  nested
                >
                  {editingPlan && (
                    <Paper
                      ref={updateFormRef}
                      sx={{
                        padding: 2,
                        marginTop: 2,
                        border: "1px solid gray",
                        width: "65%",
                        marginLeft: 50,
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: fonts.poppins,
                          fontSize: size.subtitle,
                          color: colors.primary_dark,
                          marginBottom: 2,
                        }}
                      >
                        Edit Plan
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            size="small"
                            label="Plan Name"
                            name="name"
                            value={editingPlan.name}
                            onChange={handleEditChange}
                            fullWidth
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            size="small"
                            label="Original Price"
                            name="originalPrice"
                            value={editingPlan.originalPrice}
                            onChange={handleEditChange}
                            fullWidth
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            size="small"
                            label="Discounted Price"
                            name="discountedPrice"
                            value={editingPlan.discountedPrice}
                            onChange={handleEditChange}
                            fullWidth
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            size="small"
                            label="Renewal Price"
                            name="renewalPrice"
                            value={editingPlan.renewalPrice}
                            onChange={handleEditChange}
                            fullWidth
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <TextField
                            size="small"
                            label="sponseredHrs"
                            name="SponseredHrs"
                            value={editingPlan.sponseredHrs}
                            onChange={handleEditChange}
                            fullWidth
                          />
                        </Grid>
                        <Grid
                          item
                          xs={12}
                          sx={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "flex-end",
                            alignItems: "center",
                          }}
                        >
                          <Button
                            variant="contained"
                            onClick={handleSave}
                            endIcon={<CachedIcon />}
                            sx={{
                              fontFamily: fonts.poppins,
                              backgroundImage: colors.button,
                            }}
                          >
                            Update
                          </Button>
                        </Grid>
                      </Grid>
                    </Paper>
                  )}
                </Popup>

                <IconButton onClick={() => handleEdit(plan)} color="primary">
                  <EditIcon sx={{ color: colors.primary_dark }} />
                </IconButton>
                <IconButton
                  onClick={() => handleDelete(plan._id)}
                  color="secondary"
                >
                  <DeleteIcon sx={{ color: colors.primary_dark }} />
                </IconButton>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    marginBottom: 1,
                  }}
                >
                  Original Price: {plan.originalPrice}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    marginBottom: 1,
                  }}
                >
                  Discounted Price: {plan.discountedPrice}
                </Typography>
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    marginBottom: 1,
                  }}
                >
                  Renewal Price: {plan.renewalPrice}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    marginBottom: 1,
                  }}
                >
                  Sponsered Hrs: {plan.sponseredHrs}
                </Typography>
              </Box>
            </Box>
          </Box>
        ))}
      </Paper>
    </Box>
  );
};

export default SellerPlan;
