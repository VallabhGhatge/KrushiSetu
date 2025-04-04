import React, { useState, useEffect } from "react";

const ManageDashboard = () => {
  const [images, setImages] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [editedImageId, setEditedImageId] = useState("");
  const [editedImageName, setEditedImageName] = useState("");
  const [editedImageUrl, setEditedImageUrl] = useState("");

  useEffect(() => {
    fetch("/api/images")
      .then((response) => response.json())
      .then((data) => setImages(data))
      .catch((error) => console.error(error));
  }, []);

  const handleAddImage = (e) => {
    e.preventDefault();
    const formData = new FormData();
    selectedFiles.forEach((file) => {
      formData.append("photos", file);
    });
    fetch("/api/images", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => setImages([...images, data]))
      .catch((error) => console.error(error));
    setSelectedFiles([]);
  };

  const handleEditImage = (e) => {
    e.preventDefault();
    fetch(`/api/images/${editedImageId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Methods": "PUT",
        "Access-Control-Allow-Origin": "https://krushisetu.com",
      },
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
    fetch(`/api/images/${imageId}`, { method: "DELETE" })
      .then((response) => response.json())
      .then((data) =>
        setImages(images.filter((image) => image._id !== imageId))
      )
      .catch((error) => console.error(error));
  };

  const handleFileChange = (e) => {
    setSelectedFiles(e.target.files);
  };

  return (
    <div>
      <form onSubmit={handleAddImage}>
        <input type="file" multiple onChange={handleFileChange} />
        <button type="submit">Add Image</button>
      </form>
      <form onSubmit={handleEditImage}>
        <input
          type="text"
          value={editedImageName}
          onChange={(e) => setEditedImageName(e.target.value)}
          placeholder="Image Name"
        />
        <input
          type="text"
          value={editedImageUrl}
          onChange={(e) => setEditedImageUrl(e.target.value)}
          placeholder="Image URL"
        />
        <button type="submit">Edit Image</button>
      </form>
      <button onClick={() => handleDeleteImage(editedImageId)}>
        Delete Image
      </button>
      <ul>
        {images.map((image) => (
          <li key={image._id}>
            <img src={image.url} alt={image.name} />
            <button onClick={() => handleDeleteImage(image._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageDashboard;
