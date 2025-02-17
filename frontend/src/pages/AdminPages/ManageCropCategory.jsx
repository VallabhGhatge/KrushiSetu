import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Chip,
  MenuItem,
  Paper,
  TextField,
  Typography,
  Select,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { colors, fonts, size } from "../../ColorFont/color";
import { url } from "../../ConstUrl/Url";
import { Delete, Edit } from "@mui/icons-material";

const ManageCropCategory = () => {
  const [categories, setCategories] = useState([]);
  const [existingCategories, setExistingCategories] = useState([]);
  const [categoryType, setCategoryType] = useState("");
  const [subCategories, setSubCategories] = useState([]);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [updatedCategoryType, setUpdatedCategoryType] = useState("");
  const [updatedSubCategories, setUpdatedSubCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [open, setOpen] = useState(false);
  const [displaySub, setDisplaySub] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  useEffect(() => {
    fetch(`${url}/api/get-categories`)
      .then((response) => response.json())
      .then((data) => {
        setCategories(data);
        setExistingCategories(data);
      })
      .catch((error) => setError(error.message));
  }, []);

  const handleAddCropCategory = (event) => {
    event.preventDefault();
    if (selectedCategory) {
      fetch(`${url}/api/add-category`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ categoryType: selectedCategory, subCategories }),
      })
        .then((response) => response.json())
        .then((data) => {
          const existingCategoryIndex = categories.findIndex(
            (category) => category._id === data._id
          );
          if (existingCategoryIndex !== -1) {
            categories[existingCategoryIndex] = data;
          } else {
            setCategories([...categories, data]);
          }
          setSubCategories([]);
          setSuccess("Crop category added successfully!");
        })
        .catch((error) => setError(error.message));
    } else {
      fetch(`${url}/api/add-category`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ categoryType, subCategories }),
      })
        .then((response) => response.json())
        .then((data) => {
          setCategories([...categories, data]);
          setCategoryType("");
          setSubCategories([]);
          setSuccess("Crop category added successfully!");
        })
        .catch((error) => setError(error.message));
    }
  };

  const handleEditCategory = (id, categoryType, subCategories) => {
    setShowEditForm(true);
    setEditingCategoryId(id);
    setUpdatedCategoryType(categoryType);
    setUpdatedSubCategories(subCategories);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleSaveEditCategory = (id) => {
    fetch(`${url}/api/update-category/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        categoryType: updatedCategoryType,
        subCategories: updatedSubCategories,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        setCategories(
          categories.map((category) =>
            category._id === id
              ? {
                  ...category,
                  categoryType: updatedCategoryType,
                  subCategories: updatedSubCategories,
                }
              : category
          )
        );
        // setEditingCategoryId(null);
        // setUpdatedCategoryType("");
        // setUpdatedSubCategories([]);
        setShowEditForm(false);
        setSuccess("Crop category updated successfully!");
      })
      .catch((error) => setError(error.message));
  };

  const handleDeleteCropCategory = (id) => {
    fetch(`${url}/api/delete-category/${id}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then((data) => {
        setCategories(categories.filter((category) => category._id !== id));
        setSuccess("Crop category deleted successfully!");
      })
      .catch((error) => setError(error.message));
  };

  return (
    <Box sx={{ margin: "20px" }}>
      <Box sx={{ marginBottom: 5 }}>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.title,
            fontWeight: 600,
            color: colors.primary_dark,
          }}
        >
          Manage Crop Categories
        </Typography>
      </Box>

      <Box>
        {error && (
          <Typography sx={{ color: "red", fontFamily: fonts.poppins }}>
            {error}
          </Typography>
        )}
        {success && (
          <Typography sx={{ color: "green", fontFamily: fonts.poppins }}>
            {success}
          </Typography>
        )}
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "flex-end",
          alignItems: "center",
          marginTop: 2,
          marginBottom: 5,
        }}
      >
        <Button
          variant="contained"
          onClick={handleClickOpen}
          sx={{ fontFamily: fonts.poppins, backgroundImage: colors.button }}
        >
          Add New Category
        </Button>
      </Box>

      <Box>
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle
            sx={{
              fontFamily: fonts.poppins,
              fontWeight: 600,
              color: colors.primary_dark,
              fontSize: size.title,
            }}
          >
            Add Crop Category
          </DialogTitle>
          <DialogContent>
            <Box
              component="form"
              onSubmit={handleAddCropCategory}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 3,
                padding: 4,
                borderRadius: 2,
                maxWidth: "1000px",
                margin: "auto",
                marginBottom: 5,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  gap: 3,
                  width: "100%",
                }}
              >
                {/* Category Type Box */}
                <Box sx={{ width: { xs: "100%", sm: "48%" } }}>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.subtitle,
                      fontWeight: 600,
                      color: "#555",
                      marginBottom: 1,
                    }}
                  >
                    Category Type
                  </Typography>
                  <FormControl
                    fullWidth
                    size="small"
                    sx={{ backgroundColor: "white", borderRadius: 1 }}
                  >
                    <InputLabel id="demo-simple-select-label">
                      Select Category
                    </InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={selectedCategory}
                      label="Select Category"
                      onChange={(event) =>
                        setSelectedCategory(event.target.value)
                      }
                    >
                      <MenuItem
                        value=""
                        onClick={() => {
                          setDisplaySub(true);
                        }}
                      >
                        Create New Category
                      </MenuItem>
                      {existingCategories.map((category) => (
                        <MenuItem
                          key={category._id}
                          value={category.categoryType}
                        >
                          {category.categoryType}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>

                {/* New Category Box */}
                {displaySub && (
                  <Box sx={{ width: { xs: "100%", sm: "48%" } }}>
                    {/* <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.subtitle,
                        fontWeight: 600,
                        color: "#555",
                        marginBottom: 1,
                      }}
                    >
                      New Category
                    </Typography> */}
                    {selectedCategory === "" && (
                      <TextField
                        placeholder="add new category"
                        value={categoryType}
                        onChange={(event) =>
                          setCategoryType(event.target.value)
                        }
                        size="small"
                        fullWidth
                        sx={{ backgroundColor: "white", borderRadius: 1 }}
                      />
                    )}
                  </Box>
                )}

                {/* Subcategories Box */}
                <Box sx={{ width: "100%" }}>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.subtitle,
                      fontWeight: 600,
                      color: "#555",
                      marginBottom: 1,
                    }}
                  >
                    Subcategories
                  </Typography>
                  <TextField
                    value={subCategories.join(", ")}
                    onChange={(event) =>
                      setSubCategories(event.target.value.split(", "))
                    }
                    size="small"
                    fullWidth
                    sx={{ backgroundColor: "white", borderRadius: 1 }}
                  />
                </Box>
              </Box>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button
              variant="contianed"
              sx={{
                fontFamily: fonts.poppins,
                backgroundImage: colors.button,
                color: "white",
              }}
              onClick={handleClose}
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddCropCategory}
              type="submit"
              form="add-crop-category-form"
              variant="contianed"
              sx={{
                fontFamily: fonts.poppins,
                backgroundImage: colors.button,
                color: "white",
              }}
            >
              Add Category
            </Button>
          </DialogActions>
        </Dialog>
      </Box>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
        {categories.map((category) => (
          <Box
            key={category._id}
            sx={{
              flex: "1 1 calc(50% - 24px)", // Two cards per row with some spacing
              boxSizing: "border-box",
            }}
          >
            <Box
              sx={{
                padding: 4,
                borderRadius: 5,
                background: "rgba(255, 255, 255, 0.8)", // Glassmorphic background
                backdropFilter: "blur(12px)", // Blurred effect
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "0 12px 32px rgba(0, 0, 0, 0.15)",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 3,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.title,
                    fontWeight: 700,
                    color: colors.primary_dark,
                  }}
                >
                  {category.categoryType}
                </Typography>
                <Box sx={{ display: "flex", gap: 1.5 }}>
                  <Edit
                    onClick={() =>
                      handleEditCategory(
                        category._id,
                        category.categoryType,
                        category.subCategories
                      )
                    }
                    sx={{
                      color: colors.primary_dark,
                      fontSize: "1.5rem",
                      cursor: "pointer",
                      transition: "color 0.2s ease",
                      "&:hover": { color: colors.primary_light },
                    }}
                  />
                  <Delete
                    onClick={() => handleDeleteCropCategory(category._id)}
                    sx={{
                      color: colors.primary_dark,
                      fontSize: "1.5rem",
                      cursor: "pointer",
                      transition: "color 0.2s ease",
                      "&:hover": { color: "red" },
                    }}
                  />
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 2,
                  marginBottom: 3,
                }}
              >
                {category.subCategories.map((subcategory, index) => (
                  <Box
                    key={subcategory}
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.formLabel,
                      fontWeight: 500,
                      color: colors.text_secondary,
                      paddingLeft: 2,
                      borderLeft: "3px solid " + colors.primary_light,
                      width: "calc(20% - 8px)", // 20% to fit 5 items per row, with some gap
                      marginBottom: 0.8,
                    }}
                  >
                    {subcategory}
                  </Box>
                ))}
              </Box>

              {showEditForm && editingCategoryId === category._id && (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    background: "rgba(255, 255, 255, 0.9)",
                    padding: 4,
                    borderRadius: 10,
                    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.subtitle,
                        fontWeight: 600,
                        color: colors.primary_dark,
                        marginBottom: 1,
                      }}
                    >
                      Category Type
                    </Typography>
                    <TextField
                      value={updatedCategoryType}
                      onChange={(event) =>
                        setUpdatedCategoryType(event.target.value)
                      }
                      size="small"
                      fullWidth
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: colors.border },
                          "&:hover fieldset": {
                            borderColor: colors.primary_dark,
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: colors.primary_light,
                          },
                        },
                      }}
                    />
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.subtitle,
                        fontWeight: 600,
                        color: colors.primary_dark,
                        marginBottom: 1,
                      }}
                    >
                      Subcategories
                    </Typography>
                    <TextField
                      value={updatedSubCategories.join(", ")}
                      onChange={(event) =>
                        setUpdatedSubCategories(event.target.value.split(", "))
                      }
                      size="small"
                      fullWidth
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: colors.border },
                          "&:hover fieldset": {
                            borderColor: colors.primary_dark,
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: colors.primary_light,
                          },
                        },
                      }}
                    />
                  </Box>

                  <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                    <Button
                      variant="contained"
                      size="medium"
                      type="submit"
                      sx={{
                        fontFamily: fonts.poppins,
                        paddingX: 4,
                        borderRadius: 6,
                        backgroundImage: colors.button,
                      }}
                      onClick={() => handleSaveEditCategory(category._id)}
                    >
                      Save
                    </Button>
                  </Box>
                </Box>
              )}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ManageCropCategory;
