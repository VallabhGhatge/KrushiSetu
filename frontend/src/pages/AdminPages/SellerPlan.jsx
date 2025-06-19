import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  Grid,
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
import CachedIcon from "@mui/icons-material/Cached";
import { fonts, size, colors } from "../../ColorFont/color";
import { url } from "../../ConstUrl/Url";
import { Add } from "@mui/icons-material";

const SellerPlan = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [plans, setPlans] = useState([]);
  const [editingPlan, setEditingPlan] = useState(null);
  const [loading, setLoading] = useState(true); // State to handle loading state
  const [error, setError] = useState(null); // State to handle error
  const [isOpen, setIsOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [newPlan, setNewPlan] = useState({
    name: "",
    originalPrice: "",
    discountedPrice: "",
    sponseredHrs: "",
  });

  const updateFormRef = useRef(null);

  // Fetch all plans
  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await fetch(`${url}/api/get-seller-plans`);
      const data = await response.json();
      setPlans(data);
    } catch (error) {
    } finally {
      setLoading(false); // Set loading to false after the request completes
    }
  };

  // Handle editing a plan
  const handleEdit = (plan) => {
    setIsOpen(true);
    setEditingPlan({ ...plan });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewPlan({ ...newPlan, [name]: value });
  };

  const handleAdd = async () => {
    try {
      const response = await fetch(`${url}/api/add-seller-plans`, {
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
          sponseredHrs: "",
        });
      }
    } catch (error) {
      console.error(error);
    }
    setOpen(false);
  };

  const handleClose = () => {
    setOpen(false);
    setNewPlan({
      name: "",
      originalPrice: "",
      discountedPrice: "",
      sponseredHrs: "",
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingPlan({ ...editingPlan, [name]: value });
  };

  const handleSave = async () => {
    try {
      const response = await fetch(
        `${url}/api/update-seller-plans/${editingPlan._id}`,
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
    } catch (error) {}
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${url}/api/delete-seller-plans/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchPlans();
      }
    } catch (error) {}
  };

  const handleClickOpen = () => {
    setOpen(true);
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
          Manage Plans For Seller
        </Typography>

        <Button
          variant="contained"
          onClick={handleClickOpen}
          sx={{
            fontFamily: fonts.poppins,
            backgroundImage: colors.button,
            width: isMobile ? "100%" : "auto",
            padding: "8px 20px",
            borderRadius: 2,
          }}
        >
          Add New Plan
        </Button>
      </Box>

      <Box>
        <Dialog
          open={isOpen}
          onClose={() => setIsOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 3,
              padding: isMobile ? 2 : 3,
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
            },
          }}
        >
          <DialogTitle
            sx={{
              fontFamily: fonts.poppins,
              fontSize: isMobile ? size.mobileSubtitle : size.subtitle,
              color: colors.primary_dark,
              textAlign: "center",
              marginBottom: 2,
            }}
          >
            Edit Plan
          </DialogTitle>

          {editingPlan && (
            <DialogContent>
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
                    label="No of Hours"
                    name="sponseredHrs"
                    value={editingPlan.sponseredHrs}
                    onChange={handleEditChange}
                    fullWidth
                  />
                </Grid>
              </Grid>
            </DialogContent>
          )}

          <DialogActions
            sx={{
              justifyContent: "flex-end",
              flexDirection: isMobile ? "column" : "row",
              gap: isMobile ? 1 : 0,
            }}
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
                width: isMobile ? "100%" : "auto",
              }}
            >
              Update
            </Button>
            <Button
              onClick={() => setIsOpen(false)}
              sx={{
                fontFamily: fonts.poppins,
                color: colors.primary_dark,
                width: isMobile ? "100%" : "auto",
              }}
            >
              Cancel
            </Button>
          </DialogActions>
        </Dialog>
      </Box>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle
          sx={{ fontFamily: fonts.poppins, color: colors.primary_dark }}
        >
          Add New Seller Plan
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
                  label="No of Hours"
                  name="sponseredHrs"
                  value={newPlan.sponseredHrs}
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
            startIcon={<Add />}
            sx={{ fontFamily: fonts.poppins, backgroundImage: colors.button }}
          >
            Add Plan
          </Button>
        </DialogActions>
      </Dialog>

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
                    No of Sponsered Hours:{" "}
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
                      {plan.sponseredHrs} Hrs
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

                {/* <Button
                  variant="contained"
                  sx={{
                    backgroundImage: colors.button,
                    borderRadius: isMobile ? 5 : 10,
                    width: isMobile ? "100%" : "auto",
                  }}
                  onClick={() => handleDelete(plan._id)}
                >
                  <DeleteIcon />
                </Button> */}
              </Box>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default SellerPlan;
