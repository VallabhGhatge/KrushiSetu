import React, { useState, useEffect } from "react";

const ManageCropCategory = () => {
  const [cropCategories, setCropCategories] = useState([]);
  const [categoryType, setCategoryType] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [updatedCategoryType, setUpdatedCategoryType] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/get-crops")
      .then((response) => response.json())
      .then((data) => setCropCategories(data))
      .catch((error) => setError(error.message));
  }, []);

  const handleAddCropCategory = (event) => {
    event.preventDefault();
    fetch("http://localhost:5000/api/add-crop", {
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
    fetch(`http://localhost:5000/api/update-crop/${id}`, {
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
    <div>
      <h1>Manage Crop Categories</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
      <form onSubmit={handleAddCropCategory}>
        <label>
          Category Type:
          <input
            type="text"
            value={categoryType}
            onChange={(event) => setCategoryType(event.target.value)}
          />
        </label>
        <button type="submit">Add Category</button>
      </form>
      <ul>
        {cropCategories.map((category) => (
          <li key={category._id}>
            {category.categoryType}
            <button onClick={() => handleDeleteCropCategory(category._id)}>
              Delete
            </button>
            <button
              onClick={() =>
                handleEditCategory(category._id, category.categoryType)
              }
            >
              Edit
            </button>
            {category._id === editingCategoryId && (
              <input
                type="text"
                value={updatedCategoryType}
                onChange={(event) => setUpdatedCategoryType(event.target.value)}
              />
            )}
            {category._id === editingCategoryId && (
              <button onClick={() => handleSaveEditCategory(category._id)}>
                Save
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageCropCategory;
