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
} from "@mui/material";
import { colors, fonts, size } from "../../ColorFont/color";
import { url } from "../../ConstUrl/Url";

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

  useEffect(() => {
    fetch(`http://localhost:5000/api/get-categories`)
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
      fetch(`http://localhost:5000/api/add-category`, {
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
      fetch(`http://localhost:5000/api/add-category`, {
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
    setEditingCategoryId(id);
    setUpdatedCategoryType(categoryType);
    setUpdatedSubCategories(subCategories);
  };

  const handleSaveEditCategory = (id) => {
    fetch(`http://localhost:5000/api/update-category/${id}`, {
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
        setEditingCategoryId(null);
        setUpdatedCategoryType("");
        setUpdatedSubCategories([]);
        setSuccess("Crop category updated successfully!");
      })
      .catch((error) => setError(error.message));
  };

  const handleDeleteCropCategory = (id) => {
    fetch(`http://localhost:5000/api/delete-category/${id}`, {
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

      <form onSubmit={handleAddCropCategory}>
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Box>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: size.subtitle,
                fontWeight: 600,
                marginBottom: 1,
                color: "gray",
              }}
            >
              Category Type
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 2,
              marginBottom: 5,
            }}
          >
            <FormControl sx={{ width: "50%" }}>
              <InputLabel id="demo-simple-select-label">
                Select Category
              </InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={selectedCategory}
                label="Select Category"
                onChange={(event) => setSelectedCategory(event.target.value)}
              >
                <MenuItem value="">Create New Category</MenuItem>
                {existingCategories.map((category) => (
                  <MenuItem key={category._id} value={category.categoryType}>
                    {category.categoryType}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            {selectedCategory === "" && (
              <TextField
                value={categoryType}
                onChange={(event) => setCategoryType(event.target.value)}
                size="small"
                sx={{ width: "50%" }}
              />
            )}
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: size.subtitle,
                fontWeight: 600,
                marginBottom: 1,
                color: "gray",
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
              sx={{ width: "50%" }}
            />
            <Button
              variant="contained"
              sx={{ fontFamily: fonts.poppins, backgroundImage: colors.button }}
              onClick={handleAddCropCategory}
            >
              Add Category
            </Button>
          </Box>
        </Box>
      </form>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {categories.map((category) => (
          <Paper
            sx={{ padding: 2, background: colors.background3 }}
            elevation={2}
            key={category._id}
          >
            <Box>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.subtitle,
                  fontWeight: 600,
                  color: colors.primary_dark,
                }}
              >
                {category.categoryType}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {category.subCategories.map((subcategory) => (
                <Typography
                  key={subcategory}
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    fontWeight: 500,
                    color: colors.text,
                  }}
                >
                  - {subcategory}
                </Typography>
              ))}
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Button
                variant="contained"
                sx={{
                  fontFamily: fonts.poppins,
                  backgroundImage: colors.button,
                }}
                onClick={() =>
                  handleEditCategory(
                    category._id,
                    category.categoryType,
                    category.subCategories
                  )
                }
              >
                Edit
              </Button>
              <Button
                variant="contained"
                sx={{
                  fontFamily: fonts.poppins,
                  backgroundImage: colors.button,
                }}
                onClick={() => handleDeleteCropCategory(category._id)}
              >
                Delete
              </Button>
            </Box>
            {editingCategoryId === category._id && (
              <form onSubmit={(event) => handleSaveEditCategory(category._id)}>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.subtitle,
                        fontWeight: 600,
                        marginBottom: 1,
                        color: "gray",
                      }}
                    >
                      Category Type
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 2,
                      marginBottom: 5,
                    }}
                  >
                    <TextField
                      value={updatedCategoryType}
                      onChange={(event) =>
                        setUpdatedCategoryType(event.target.value)
                      }
                      size="small"
                      sx={{ width: "50%" }}
                    />
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.subtitle,
                        fontWeight: 600,
                        marginBottom: 1,
                        color: "gray",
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
                      sx={{ width: "50%" }}
                    />
                    <Button
                      variant="contained"
                      sx={{
                        fontFamily: fonts.poppins,
                        backgroundImage: colors.button,
                      }}
                      type="submit"
                    >
                      Save
                    </Button>
                  </Box>
                </Box>
              </form>
            )}
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default ManageCropCategory;
