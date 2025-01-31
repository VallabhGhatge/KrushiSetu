import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Chip,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { colors, fonts, size } from "../../ColorFont/color";
import { Delete, Edit } from "@mui/icons-material";
import { url } from "../../ConstUrl/Url";

const ManageCropCategory = () => {
  const [cropCategories, setCropCategories] = useState([]);
  const [categoryType, setCategoryType] = useState("");
  const [subCategoryType, setSubCategoryType] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [updatedCategoryType, setUpdatedCategoryType] = useState("");
  const [updatedSubCategoryType, setUpdatedSubCategoryType] = useState("");
  const [updatedSubcategories, setUpdatedSubcategories] = useState([]);
  const [category, setCategory] = useState({});
  const [newCategoryName, setNewCategoryName] = useState("");

  const [existingCategories, setExistingCategories] = useState([]);
  useEffect(() => {
    fetch(`http://localhost:5000/api/get-crops`)
      .then((response) => response.json())
      .then((data) => {
        setCropCategories(data);
        const uniqueCategories = [
          ...new Set(data.map((category) => category.categoryType)),
        ];
        const filteredCategories = uniqueCategories.filter(
          (category) => category !== ""
        );
        setExistingCategories(filteredCategories);
      })
      .catch((error) => setError(error.message));
  }, []);
  const handleAddCropCategory = (event) => {
    event.preventDefault();
    if (categoryType === "new") {
      fetch(`http://localhost:5000/api/add-crop`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          categoryType: newCategoryName,
          subCategoryType,
        }),
      })
        .then((response) => response.json())
        .then((data) => {
          setCropCategories([...cropCategories, data]);
          setCategoryType("");
          setNewCategoryName("");
          setSubCategoryType("");
          setSuccess("Crop category added successfully!");
        })
        .catch((error) => setError(error.message));
    } else {
      fetch(`http://localhost:5000/api/add-crop`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ categoryType, subCategoryType }),
      })
        .then((response) => response.json())
        .then((data) => {
          setCropCategories([...cropCategories, data]);
          setCategoryType("");
          setSubCategoryType("");
          setSuccess("Crop category added successfully!");
        })
        .catch((error) => setError(error.message));
    }
  };
  const handleEditCategory = (id, categoryType, subCategoryType) => {
    setEditingCategoryId(id);
    setUpdatedCategoryType(categoryType);
    setUpdatedSubCategoryType(subCategoryType);
  };

  const handleSaveEditCategory = (id) => {
    fetch(`http://localhost:5000/api/update-crop/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        categoryType: updatedCategoryType,
        subCategoryType: updatedSubCategoryType,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        setCropCategories(
          cropCategories.map((category) =>
            category._id === id
              ? {
                  ...category,
                  categoryType: updatedCategoryType,
                  subCategoryType: updatedSubCategoryType,
                }
              : category
          )
        );
        setEditingCategoryId(null);
        setUpdatedCategoryType("");
        setUpdatedSubCategoryType("");
        setSuccess("Crop category updated successfully!");
      })
      .catch((error) => setError(error.message));
  };
  const handleUpdateSubcategory = (event, subcategoryId) => {
    const updatedSubcategory = event.target.value;
    const updatedSubcategories = category.subCategories.map((subcategory) => {
      if (subcategory._id === subcategoryId) {
        return { ...subcategory, subCategoryType: updatedSubcategory };
      }
      return subcategory;
    });
    setUpdatedSubcategories(updatedSubcategories);
  };
  const handleDeleteCropCategory = (id) => {
    fetch(`http://localhost:5000/api/delete-crop/${id}`, { method: "DELETE" })
      .then((response) => response.json())
      .then((data) => {
        setCropCategories(
          cropCategories.filter((category) => category._id !== id)
        );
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
            <TextField
              select
              value={categoryType}
              onChange={(event) => setCategoryType(event.target.value)}
              size="small"
              sx={{ width: "50%" }}
            >
              <MenuItem value="">Select Category</MenuItem>
              {existingCategories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
              <MenuItem value="new">Add New Category</MenuItem>
            </TextField>
            {categoryType === "new" && (
              <TextField
                value={newCategoryName}
                onChange={(event) => setNewCategoryName(event.target.value)}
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
              Subcategory Type
            </Typography>
            <TextField
              value={subCategoryType}
              onChange={(event) => setSubCategoryType(event.target.value)}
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
        {cropCategories.map((category) => (
          <Paper
            sx={{ padding: 2, background: colors.background3 }}
            elevation={2}
            key={category._id}
          >
            <Box>
              {category.subCategories.map((subcategory) => (
                <Typography
                  key={subcategory._id}
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.subtitle,
                    fontWeight: 600,
                    color: colors.primary_dark,
                  }}
                >
                  {subcategory.subCategoryType}
                </Typography>
              ))}
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {category.subCategories.map((subcategory) => (
                <Typography
                  key={subcategory._id}
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    fontWeight: 500,
                    color: colors.text,
                  }}
                >
                  -
                </Typography>
              ))}
              <Typography>{category.categoryType}</Typography>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default ManageCropCategory;
