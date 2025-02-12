import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Grid,
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Paper,
} from "@mui/material";
import { url } from "../../ConstUrl/Url";

const ManageDashboard = () => {
  const [images, setImages] = useState([]);
  const [imageName, setImageName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [editedImageId, setEditedImageId] = useState("");
  const [editedImageName, setEditedImageName] = useState("");
  const [editedImageUrl, setEditedImageUrl] = useState("");

  useEffect(() => {
    fetch(`${url}/api/images`)
      .then((response) => response.json())
      .then((data) => setImages(data))
      .catch((error) => console.error(error));
  }, []);

  const handleAddImage = (e) => {
    e.preventDefault();
    fetch(`${url}/api/images`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: imageName, url: imageUrl }),
    })
      .then((response) => response.json())
      .then((data) => setImages([...images, data]))
      .catch((error) => console.error(error));
    setImageName("");
    setImageUrl("");
  };

  const handleEditImage = (e) => {
    e.preventDefault();
    fetch(`${url}/api/images/${editedImageId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editedImageName, url: editedImageUrl }),
    })
      .then((response) => response.json())
      .then((data) =>
        setImages(
          images.map((image) => (image._id === editedImageId ? data : image))
        )
      )
      .catch((error) => console.error(error));
    setEditedImageName("");
    setEditedImageUrl("");
  };

  const handleDeleteImage = (imageId) => {
    fetch(`${url}/api/images/${imageId}`, { method: "DELETE" })
      .then((response) => response.json())
      .then((data) =>
        setImages(images.filter((image) => image._id !== imageId))
      )
      .catch((error) => console.error(error));
  };

  return (
    <Box sx={{ padding: 3, maxWidth: 600, margin: "auto" }}>
    {/* Add Image Form */}
    <Paper sx={{ padding: 3, marginBottom: 3 }} elevation={3}>
      <Typography variant="h6" fontWeight={600} textAlign="center">
        Add New Image
      </Typography>
      <form onSubmit={handleAddImage}>
        <TextField
          fullWidth
          label="Image Name"
          variant="outlined"
          margin="normal"
          value={imageName}
          onChange={(e) => setImageName(e.target.value)}
        />
        <TextField
          fullWidth
          label="Image URL"
          variant="outlined"
          margin="normal"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <Button type="submit" variant="contained" color="primary" fullWidth>
          Add Image
        </Button>
      </form>
    </Paper>

    {/* Edit Image Form */}
    <Paper sx={{ padding: 3, marginBottom: 3 }} elevation={3}>
      <Typography variant="h6" fontWeight={600} textAlign="center">
        Edit Image
      </Typography>
      <form onSubmit={handleEditImage}>
        <TextField
          fullWidth
          label="Image Name"
          variant="outlined"
          margin="normal"
          value={editedImageName}
          onChange={(e) => setEditedImageName(e.target.value)}
        />
        <TextField
          fullWidth
          label="Image URL"
          variant="outlined"
          margin="normal"
          value={editedImageUrl}
          onChange={(e) => setEditedImageUrl(e.target.value)}
        />
        <Button  type="submit" variant="contained" color="secondary" fullWidth>
          Edit Image
        </Button>
      </form>
    </Paper>


    {/* Image List */}
    <Grid container spacing={3} sx={{ marginTop: 3 }}>
      {images.map((image) => (
        <Grid item xs={12} sm={6} md={4} key={image._id}>
          <Card sx={{ maxWidth: 250 }}>
            <CardMedia component="img" height="140" image={image.url} alt={image.name} />
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600} textAlign="center">
                {image.name}
              </Typography>
            </CardContent>
            <CardActions sx={{ justifyContent: "center" }}>
              <Button
                size="small"
                color="error"
                variant="contained"
                onClick={() => handleDeleteImage(image._id)}
              >
                Delete
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  </Box>
  );
};

export default ManageDashboard;
