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
  useMediaQuery,
  IconButton,
} from "@mui/material";
import { colors, fonts, size } from "../../ColorFont/color";
import { url } from "../../ConstUrl/Url";
import { CalendarToday, Delete, Edit, Upload } from "@mui/icons-material";
import { styled, useTheme } from "@mui/material/styles";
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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [bannerImages, setBannerImages] = useState([]);
  const [uploadImage, setUploadImage] = useState(false);
  const [editingImageId, setEditingImageId] = useState(null);
  const [updatedImage, setUpdatedImage] = useState(null);

  useEffect(() => {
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
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Methods": "PUT",
        "Access-Control-Allow-Origin": "https://krushisetu.com",
      },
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
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: "space-between",
          alignItems: isMobile ? "flex-start" : "center",
          marginBottom: 4,
          gap: isMobile ? 2 : 0,
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: isMobile ? size.mobileTitle : size.title,
            fontWeight: 700,
            color: colors.primary_dark,
            lineHeight: 1.2,
          }}
        >
          Manage Dashboard
        </Typography>

        <Button
          variant="contained"
          onClick={() => setUploadImage(true)}
          sx={{
            fontFamily: fonts.poppins,
            background: colors.primary_dark,
            padding: "8px 20px",
            borderRadius: 2,
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
            "&:hover": {
              transform: "translateY(-2px)",
              boxShadow: "0 6px 16px rgba(0, 0, 0, 0.15)",
            },
            transition: "all 0.3s ease",
            display: "flex",
            alignItems: "center",
            width: isMobile ? "100%" : "auto",
            textTransform: "none",
          }}
        >
          <Upload sx={{ marginRight: 1, fontSize: "1.2rem" }} />
          Upload New Image
        </Button>
      </Box>

      {/* Image Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: isMobile
            ? "1fr"
            : "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 3,
          marginBottom: 4,
        }}
      >
        {bannerImages.map((image) => (
          <Paper
            key={image._id}
            elevation={3}
            sx={{
              borderRadius: 3,
              overflow: "hidden",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: "0 12px 24px rgba(0, 0, 0, 0.15)",
              },
              position: "relative",
              background: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(8px)",
            }}
          >
            <Box
              sx={{
                position: "relative",
                height: "200px",
                overflow: "hidden",
              }}
            >
              <img
                src={`${url}/${image.url}`}
                alt={image.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s ease",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  padding: 1,
                  background: "rgba(0, 0, 0, 0.5)",
                  borderRadius: "0 0 0 16px",
                  display: "flex",
                  gap: 1,
                }}
              >
                <IconButton
                  onClick={() => handleDeleteImage(image._id)}
                  sx={{
                    color: "white",
                    background: colors.primary,
                    "&:hover": { background: colors.primary_dark },
                  }}
                >
                  <Delete fontSize="small" />
                </IconButton>
              </Box>
            </Box>

            <Box sx={{ padding: 3 }}>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.subtitle,
                  fontWeight: 600,
                  color: colors.primary_dark,
                  marginBottom: 1,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {image.name}
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.textSecondary,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <CalendarToday fontSize="small" />
                {new Date(image.createdAt).toLocaleDateString()}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Box>

      {/* Upload Dialog */}
      <Dialog
        open={uploadImage}
        onClose={() => setUploadImage(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 3,
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(12px)",
            padding: isMobile ? 2 : 3,
          },
        }}
      >
        <DialogTitle
          sx={{
            fontFamily: fonts.poppins,
            fontWeight: 700,
            color: colors.primary_dark,
            fontSize: isMobile ? size.mobileTitle : size.title,
            textAlign: "center",
            paddingBottom: 2,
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
              padding: 2,
            }}
          >
            {/* Drag and Drop Area */}
            <Box
              sx={{
                width: "100%",
                border: `2px dashed ${colors.primary}`,
                borderRadius: 2,
                padding: 4,
                textAlign: "center",
                cursor: "pointer",
                transition: "all 0.3s ease",
                "&:hover": {
                  background: "rgba(0, 0, 0, 0.02)",
                  borderColor: colors.primary_dark,
                },
              }}
              onClick={() => document.getElementById("file-input").click()}
            >
              <CloudUploadIcon
                sx={{ fontSize: "3rem", color: colors.primary, mb: 1 }}
              />
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.subtitle,
                  fontWeight: 600,
                  color: colors.primary_dark,
                  mb: 1,
                }}
              >
                Drag & Drop your image here
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.textSecondary,
                  mb: 2,
                }}
              >
                or click to browse files
              </Typography>
              <input
                id="file-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
              <Button
                component="span"
                variant="contained"
                startIcon={<Upload />}
                sx={{
                  background: colors.button,
                  "&:hover": { background: colors.button_hover },
                }}
              >
                Select File
              </Button>
            </Box>

            {/* Preview Section */}
            {selectedFile && (
              <Box sx={{ width: "100%", mt: 2 }}>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.subtitle,
                    fontWeight: 600,
                    color: colors.primary_dark,
                    mb: 1,
                  }}
                >
                  Preview
                </Typography>
                <Box
                  sx={{
                    border: "1px solid #eee",
                    borderRadius: 2,
                    padding: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  {selectedFile instanceof Blob && (
                    <img
                      src={URL.createObjectURL(selectedFile)}
                      alt="Preview"
                      style={{
                        width: "80px",
                        height: "80px",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                      onLoad={() => URL.revokeObjectURL(selectedFile)} // Clean up memory
                    />
                  )}
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontWeight: 500,
                        fontSize: size.formLabel,
                      }}
                    >
                      {selectedFile.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontSize: size.small,
                        color: colors.textSecondary,
                      }}
                    >
                      {(selectedFile.size / 1024).toFixed(2)} KB
                    </Typography>
                  </Box>
                </Box>
              </Box>
            )}
          </Box>
        </DialogContent>

        <DialogActions sx={{ padding: 3, justifyContent: "center" }}>
          <Button
            onClick={() => setUploadImage(false)}
            variant="outlined"
            sx={{
              fontFamily: fonts.poppins,
              color: colors.primary_dark,
              borderColor: colors.primary_dark,
              minWidth: "120px",
              "&:hover": {
                borderColor: colors.primary,
              },
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            variant="contained"
            disabled={!selectedFile}
            sx={{
              fontFamily: fonts.poppins,
              background: `linear-gradient(135deg, ${colors.button} 0%, ${colors.button_hover} 100%)`,
              minWidth: "120px",
              color: "white",
              "&:disabled": {
                background: "#eee",
                color: "#999",
              },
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
