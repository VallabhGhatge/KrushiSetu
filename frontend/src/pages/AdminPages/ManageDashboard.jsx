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
    fetch("http://localhost:5000/api/get-banner-images")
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

    fetch("http://localhost:5000/api/upload-banner-images", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => console.log(data))
      .then(() => setUploadImage(!uploadImage))
      .catch((error) => console.error(error));
  };

  const handleDeleteImage = (id) => {
    fetch(`http://localhost:5000/api/delete-banner-images/${id}`, {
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
    fetch(`http://localhost:5000/api/update-banner-image/${id}`, {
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
          Manage Dashboard
        </Typography>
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
          onClick={() => setUploadImage(true)}
          sx={{ fontFamily: fonts.poppins, backgroundImage: colors.button }}
        >
          Upload New Image
        </Button>
      </Box>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
        {bannerImages.map((image) => (
          <Box
            key={image._id}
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
                boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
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
                  {image.name}
                </Typography>
                <Box sx={{ display: "flex", gap: 1.5 }}>
                  {/* <Edit
                    onClick={() => handleEditImage(image._id, image)}
                    sx={{
                      color: colors.primary_dark,
                      fontSize: "1.5rem",
                      cursor: "pointer",
                      transition: "color 0.2s ease",
                      "&:hover": { color: colors.primary_light },
                    }}
                  /> */}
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
                <img
                  src={`http://localhost:5000/${image.url}`}
                  alt={image.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "30px",
                    padding: "14px",
                  }}
                />
              </Box>

              {/* {editingImageId === image._id && (
                <form onSubmit={(event) => handleSaveEditImage(image._id)}>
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
                        Image
                      </Typography>
                      <input
                        type="file"
                        onChange={(event) =>
                          setUpdatedImage(event.target.files[0])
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
                      >
                        Save
                      </Button>
                    </Box>
                  </Box>
                </form>
              )} */}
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
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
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
                {/* <Button
                  component="label"
                  onChange={handleFileChange}
                  role={undefined}
                  variant="contained"
                  tabIndex={-1}
                  startIcon={<CloudUploadIcon />}
                >
                  Upload files
                  <VisuallyHiddenInput
                    type="file"
                    onChange={(event) => console.log(event.target.files)}
                    multiple
                  />
                </Button> */}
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
            onClick={() => setUploadImage(false)}
          >
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            type="submit"
            form="upload-image-form"
            variant="contianed"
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
