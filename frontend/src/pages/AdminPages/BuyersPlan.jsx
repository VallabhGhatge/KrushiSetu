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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import AddIcon from "@mui/icons-material/Add";
import CachedIcon from "@mui/icons-material/Cached";
import { fonts, size, colors } from "../../ColorFont/color";
import Popup from "reactjs-popup";
import { url } from "../../ConstUrl/Url";
import { Add } from "@mui/icons-material";

const BuyersPlan = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [plans, setPlans] = useState([]);
  const [editingPlan, setEditingPlan] = useState(null);
  const [loading, setLoading] = useState(true); // State to handle loading state
  const [error, setError] = useState(null); // State to handle error
  const [isOpen, setIsOpen] = useState(false);
  const [open, setOpen] = useState(false);

  const [showForm, setShowForm] = useState(false);

  const [newPlan, setNewPlan] = useState({
    name: "",
    originalPrice: "",
    discountedPrice: "",
    renewalPrice: "",
    contacts: "",
  });

  const updateFormRef = useRef(null);

  // useEffect(() => {
  //   const fetchPlans = async () => {
  //     try {
  //       const response = await fetch(`${url}/api/users/seller`);
  //       if (!response.ok) {
  //         throw new Error("Failed to fetch sellers");
  //       }
  //       const data = await response.json();
  //       setPlans(data); // Update the sellers state with the fetched data
  //     } catch (error) {
  //       setError(error.message); // Set error message if something goes wrong
  //     } finally {
  //       setLoading(false); // Set loading to false after the request completes
  //     }
  //   };

  //   fetchPlans();
  // }, []);

  // Fetch all plans
  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await fetch(`${url}/api/plans`);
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
    setIsOpen(false);
    try {
      const response = await fetch(`${url}/api/plans/${editingPlan._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Methods": "PUT",
          "Access-Control-Allow-Origin": "https://krushisetu.com",
        },
        body: JSON.stringify(editingPlan),
      });

      if (response.ok) {
        fetchPlans();
        setEditingPlan(null);
      }
    } catch (error) {
      console.error("Error updating plan:", error);
    }
  };

  const handleClose = () => {
    setOpen(false);
    // Reset form on close if needed:
    setNewPlan({
      name: "",
      originalPrice: "",
      discountedPrice: "",
      contacts: "",
    });
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${url}/api/plans/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchPlans();
      }
    } catch (error) {
      console.error("Error deleting plan:", error);
    }
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  //  input change for new plan
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewPlan({ ...newPlan, [name]: value });
  };

  //  adding a new plan
  const handleAdd = async () => {
    try {
      const response = await fetch(`${url}/api/plans`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newPlan),
      });

      if (response.ok) {
        fetchPlans();
        setNewPlan({
          name: "",
          originalPrice: "",
          discountedPrice: "",
          renewalPrice: "",
          contacts: "",
        });
      }
    } catch (error) {
      console.error("Error adding plan:", error);
    }
    setOpen(false);
  };

  if (loading) {
    return (
      <Box sx={{ margin: "14px" }}>
        <Skeleton variant="text" sx={{ widows: 300, height: 40 }} />
        <Paper sx={{ padding: "14px", marginTop: 2 }}>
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
            padding: "14px",
            marginTop: 2,
            marginTop: 8,
          }}
        >
          <Skeleton variant="text" sx={{ widows: 200, height: 40 }} />

          {plans.map((plan) => (
            <Box key={plan._id} sx={{ marginBottom: 2, padding: "14px" }}>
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
          <Paper ref={updateFormRef} sx={{ padding: "14px", marginTop: 2 }}>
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
    <Box sx={{ margin: "14px" }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: "space-between",
          alignItems: isMobile ? "flex-start" : "center",
          marginBottom: 5,
          gap: isMobile ? 2 : 0,
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontWeight: 600,
            fontSize: isMobile ? size.mobileTitle : size.title,
            color: colors.primary_dark,
          }}
        >
          Manage Plans For Buyer
        </Typography>

        <Button
          variant="contained"
          onClick={handleClickOpen}
          sx={{
            fontFamily: fonts.poppins,
            backgroundImage: colors.button,
            width: isMobile ? "100%" : "auto",
          }}
        >
          Add New Plan
        </Button>
      </Box>

      <Box>
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
          <DialogTitle
            sx={{ fontFamily: fonts.poppins, color: colors.primary_dark }}
          >
            Add New Plan
          </DialogTitle>
          <DialogContent>
            <Paper sx={{ padding: "14px" }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    size="small"
                    label="Plan Name"
                    name="name"
                    value={newPlan.name}
                    onChange={handleChange}
                    fullWidth
                    required
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px",
                      },
                    }}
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
                    required
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px",
                      },
                    }}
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
                    required
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px",
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    size="small"
                    label="No of Contacts"
                    name="contacts"
                    value={newPlan.contacts}
                    onChange={handleChange}
                    fullWidth
                    required
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px",
                      },
                    }}
                  />
                </Grid>
              </Grid>
            </Paper>
          </DialogContent>
          <DialogActions sx={{ padding: "14px" }}>
            <Button
              variant="contained"
              size="small"
              onClick={handleClose}
              sx={{ fontFamily: fonts.poppins, backgroundImage: colors.button }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              size="small"
              color="primary"
              onClick={handleAdd}
              startIcon={<AddIcon />}
              sx={{ fontFamily: fonts.poppins, backgroundImage: colors.button }}
            >
              Add Plan
            </Button>
          </DialogActions>
        </Dialog>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 5,
          gap: isMobile ? 2 : 5,
        }}
      >
        {plans.map((plan) => (
          <Paper
            elevation={4}
            sx={{
              padding: "14px",
              width: isMobile ? "100%" : "30%",
              borderRadius: 5,
              border: "1px solid green",
              marginBottom: isMobile ? 2 : 0,
            }}
          >
            <Box key={plan._id}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: isMobile ? size.mobileTitle : size.title,
                    fontWeight: 600,
                    color: colors.primary_dark,
                  }}
                >
                  {plan.name}
                </Typography>
                <Box>
                  <Dialog
                    open={isOpen}
                    onClose={() => setIsOpen(false)}
                    maxWidth="md"
                    fullWidth
                  >
                    <DialogTitle
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.subtitle,
                        color: colors.primary_dark,
                        textAlign: "center",
                      }}
                    >
                      Edit Plan
                    </DialogTitle>

                    <DialogContent>
                      {editingPlan && (
                        <Paper
                          ref={updateFormRef}
                          sx={{
                            padding: "14px",
                            border: "1px solid gray",
                            boxShadow: "0 4px 16px rgba(0, 0, 0, 0.1)",
                            borderRadius: 2,
                          }}
                        >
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
                                label="No of Contacts"
                                name="contacts"
                                value={editingPlan.contacts}
                                onChange={handleEditChange}
                                fullWidth
                              />
                            </Grid>
                          </Grid>
                        </Paper>
                      )}
                    </DialogContent>

                    <DialogActions
                      sx={{ justifyContent: "flex-end", padding: 2 }}
                    >
                      <Button
                        variant="contained"
                        onClick={() => {
                          handleSave();
                          setIsOpen(false);
                        }}
                        endIcon={<CachedIcon />}
                        sx={{
                          fontFamily: fonts.poppins,
                          backgroundImage: colors.button,
                        }}
                      >
                        Update
                      </Button>
                    </DialogActions>
                  </Dialog>
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Box sx={{ marginTop: 3 }}>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.label,
                      marginBottom: 1,
                    }}
                  >
                    No of Contacts up to:{" "}
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: isMobile
                          ? size.mobileSubtitle
                          : size.subtitle,
                        fontWeight: 600,
                        color: colors.primary_dark,
                      }}
                    >
                      {plan.contacts}
                    </Typography>
                  </Typography>
                </Box>
                <Box sx={{ marginTop: 2 }}>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: isMobile ? 20 : 25,
                      marginBottom: 1,
                      marginTop: 2,
                      fontWeight: 600,
                      color: colors.primary_dark,
                    }}
                  >
                    ₹{plan.discountedPrice}{" "}
                    <Typography
                      component="span"
                      sx={{
                        textDecoration: "line-through",
                        color: "gray",
                        fontFamily: fonts.poppins,
                        fontSize: size.formLabel,
                        marginBottom: 1,
                      }}
                    >
                      ₹{plan.originalPrice}
                    </Typography>
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: isMobile ? "column" : "row",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  gap: 1,
                  marginTop: 4,
                }}
              >
                <Button
                  variant="contained"
                  sx={{
                    backgroundImage: colors.button,
                    width: isMobile ? "100%" : "100%",
                    borderRadius: 5,
                    display: "flex",
                    flexDirection: "row",
                    gap: 1,
                  }}
                  onClick={() => handleEdit(plan)}
                >
                  <EditIcon />
                  <Typography>Edit</Typography>
                </Button>

                <Button
                  variant="contained"
                  sx={{
                    backgroundImage: colors.button,
                    borderRadius: 5,
                    width: isMobile ? "100%" : "auto",
                  }}
                  onClick={() => handleDelete(plan._id)}
                >
                  <DeleteIcon />
                </Button>
              </Box>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default BuyersPlan;
