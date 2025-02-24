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
  Tooltip,
} from "@mui/material";
import { colors, fonts, size } from "../../ColorFont/color";
import { url } from "../../ConstUrl/Url";
import { Delete, Edit, Upload } from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

const ManageDashboard = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [bannerImages, setBannerImages] = useState([]);
  const [uploadImage, setUploadImage] = useState(false);
  const [editingImageId, setEditingImageId] = useState(null);
  const [updatedImage, setUpdatedImage] = useState(null);

  useEffect(() => {
    // fetch("http://localhost:5000/api/get-banner-images")
    fetch(`${url}/api/get-banner-images`)
      .then((response) => response.json())
      .then((data) => {
        console.log("Received banner images:", data);
        setBannerImages(data);
      })
      .catch((error) => console.error(error));
  }, [uploadImage]);

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files);
    setFileName(
      Array.prototype.slice.call(event.target.files).map((file) => file.name)
    );
  };

  const handleUpload = () => {
    const formData = new FormData();
    Array.from(selectedFile).forEach((file) => {
      formData.append("file", file);
    });
    formData.append("name", fileName);

    fetch(`${url}/api/upload-banner-images`, {
      method: "POST",
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => console.log(data))
      .then(() => setUploadImage(!uploadImage))
      .catch((error) => console.error(error));
  };

  const handleDeleteImage = (id) => {
    fetch(`${url}/api/delete-banner-images/${id}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then((data) => console.log(data))
      .catch((error) => console.error(error));

    // Update the bannerImages state
    setBannerImages(bannerImages.filter((image) => image._id !== id));
  };

  const handleEditImage = (id, image) => {
    setEditingImageId(id);
    setUpdatedImage(image);
  };

  const handleSaveEditImage = (id) => {
    // Update the image in the backend
    fetch(`${url}/api/update-banner-image/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: updatedImage }),
    })
      .then((response) => response.json())
      .then((data) => {
        setBannerImages(
          bannerImages.map((image) =>
            image._id === id
              ? {
                  ...image,
                  image: updatedImage,
                }
              : image
          )
        );
        setEditingImageId(null);
        setUpdatedImage(null);
      })
      .catch((error) => console.error(error));
  };

  const VisuallyHiddenInput = styled("input")({
    clip: "rect(0 0 0 0)",
    clipPath: "inset(50%)",
    height: 1,
    overflow: "hidden",
    position: "absolute",
    bottom: 0,
    left: 0,
    whiteSpace: "nowrap",
    width: 1,
  });

  return (
    <Box sx={{ margin: "14px" }}>
      <Box sx={{ marginBottom: 4 }}>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.title,
            fontWeight: 600,
            color: colors.primary_dark,
          }}
        >
          Manage Dashboard
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          marginBottom: 4,
        }}
      >
        <Button
          variant="contained"
          onClick={() => setUploadImage(true)}
          sx={{
            fontFamily: fonts.poppins,
            background: colors.button,
            padding: "8px 20px",
            borderRadius: "10px",
            "&:hover": {
              backgroundColor: colors.button_hover,
            },
            display: "flex",
            alignItems: "center",
          }}
        >
          <Upload sx={{ marginRight: 1 }} />
          Upload New Image
        </Button>
      </Box>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {bannerImages.map((image) => (
          <Box
            key={image._id}
            sx={{
              flex: "1 1 calc(33% - 24px)", // Ensure the cards take up 1/3 of the width
              boxSizing: "border-box",
              padding: 2,
            }}
          >
            <Box
              sx={{
                padding: 3,
                borderRadius: 5,
                background: "rgba(255, 255, 255, 0.85)",
                backdropFilter: "blur(12px)",
                // boxShadow: "0 4px 16px rgba(0, 0, 0, 0.1)",
                height: "350px", // Fixed height for consistent card size
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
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
                  {image.name}
                </Typography>
                <Box sx={{ display: "flex", gap: 1.5 }}>
                  <Tooltip title="Delete">
                    <Delete
                      onClick={() => handleDeleteImage(image._id)}
                      sx={{
                        color: colors.primary_dark,
                        fontSize: "1.5rem",
                        cursor: "pointer",
                        transition: "color 0.2s ease",
                        "&:hover": { color: "red" },
                      }}
                    />
                  </Tooltip>
                </Box>
              </Box>

              <Box sx={{ marginBottom: 3 }}>
                <img
                  src={`${url}/${image.url}`}
                  alt={image.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "10px",
                  }}
                />
              </Box>
            </Box>
          </Box>
        ))}
      </Box>

      <Dialog open={uploadImage} onClose={() => setUploadImage(false)}>
        <DialogTitle
          sx={{
            fontFamily: fonts.poppins,
            fontWeight: 600,
            color: colors.primary_dark,
            fontSize: size.title,
          }}
        >
          Upload New Image
        </DialogTitle>
        <DialogContent>
          <Box
            component="form"
            onSubmit={handleUpload}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              padding: 4,
              borderRadius: 2,
              maxWidth: "500px", // Responsive form width
              margin: "auto",
            }}
          >
            <Box sx={{ width: "100%" }}>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.subtitle,
                  fontWeight: 600,
                  color: colors.primary_dark,
                  marginBottom: 1,
                }}
              >
                Image
              </Typography>

              <Button
                component="label"
                role={undefined}
                variant="contained"
                tabIndex={-1}
                startIcon={<CloudUploadIcon />}
                onChange={handleFileChange}
              >
                Upload files
                <VisuallyHiddenInput
                  type="file"
                  onChange={(event) => console.log(event.target.files)}
                  multiple
                />
              </Button>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            sx={{
              fontFamily: fonts.poppins,
              backgroundImage: colors.button,
              color: "white",
            }}
            onClick={() => setUploadImage(false)}
          >
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            type="submit"
            form="upload-image-form"
            variant="contained"
            sx={{
              fontFamily: fonts.poppins,
              backgroundImage: colors.button,
              color: "white",
            }}
          >
            Upload
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ManageDashboard;
