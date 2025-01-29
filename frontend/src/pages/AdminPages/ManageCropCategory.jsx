import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";
import { colors, fonts, size } from "../../ColorFont/color";
import { Delete, Edit } from "@mui/icons-material";
import { url } from "../../ConstUrl/Url";

const ManageCropCategory = () => {
  const [cropCategories, setCropCategories] = useState([]);
  const [categoryType, setCategoryType] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [updatedCategoryType, setUpdatedCategoryType] = useState("");

  useEffect(() => {
    fetch(`${url}/api/get-crops`)
      .then((response) => response.json())
      .then((data) => setCropCategories(data))
      .catch((error) => setError(error.message));
  }, []);

  const handleAddCropCategory = (event) => {
    event.preventDefault();
    fetch(`${url}/api/add-crop`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ categoryType }),
    })
      .then((response) => response.json())
      .then((data) => {
        setCropCategories([...cropCategories, data]);
        setCategoryType("");
        setSuccess("Crop category added successfully!");
      })
      .catch((error) => setError(error.message));
  };

  const handleEditCategory = (id, categoryType) => {
    setEditingCategoryId(id);
    setUpdatedCategoryType(categoryType);
  };

  const handleSaveEditCategory = (id) => {
    fetch(`${url}/api/update-crop/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ categoryType: updatedCategoryType }),
    })
      .then((response) => response.json())
      .then((data) => {
        setCropCategories(
          cropCategories.map((category) =>
            category._id === id
              ? { ...category, categoryType: updatedCategoryType }
              : category
          )
        );
        setEditingCategoryId(null);
        setUpdatedCategoryType("");
        setSuccess("Crop category updated successfully!");
      })
      .catch((error) => setError(error.message));
  };

  const handleDeleteCropCategory = (id) => {
    fetch(`${url}/api/delete-crop/${id}`, { method: "DELETE" })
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
                color:'gray'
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
              value={categoryType}
              onChange={(event) => setCategoryType(event.target.value)}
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
          >
            <Box key={category._id}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 1,
                }}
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

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Delete
                    onClick={() => handleDeleteCropCategory(category._id)}
                    sx={{ color: colors.primary_dark }}
                  />
                  <Edit
                    onClick={() =>
                      handleEditCategory(category._id, category.categoryType)
                    }
                    sx={{ color: colors.primary_dark }}
                  />
                </Box>
              </Box>

               <Box sx={{ display: "flex", flexDirection: "row", justifyContent:'space-between', alignItems:'center'}}>
               {category._id === editingCategoryId && (
                  
                    <TextField
                      size="small"
                      value={updatedCategoryType}
                      onChange={(event) =>
                        setUpdatedCategoryType(event.target.value)
                      }
                      sx={{width:'50%'}}
                    />
                
                )}
               
                {category._id === editingCategoryId && (
                  <Box>
                    <Button
                      onClick={() => handleSaveEditCategory(category._id)}
                      variant="contained"
                      sx={{ fontFamily: fonts.poppins, backgroundImage:colors.button }}
                    >
                      Save
                    </Button>
                  </Box>
                )}
                </Box>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default ManageCropCategory;
