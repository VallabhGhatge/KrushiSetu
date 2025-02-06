import React, { useState, useEffect } from "react";

const ManageDashboard = () => {
  const [images, setImages] = useState([]);
  const [imageName, setImageName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [editedImageId, setEditedImageId] = useState("");
  const [editedImageName, setEditedImageName] = useState("");
  const [editedImageUrl, setEditedImageUrl] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/images")
      .then((response) => response.json())
      .then((data) => setImages(data))
      .catch((error) => console.error(error));
  }, []);

  const handleAddImage = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/api/images", {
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
    fetch(`http://localhost:5000/api/images/${editedImageId}`, {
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
    fetch(`http://localhost:5000/api/images/${imageId}`, { method: "DELETE" })
      .then((response) => response.json())
      .then((data) =>
        setImages(images.filter((image) => image._id !== imageId))
      )
      .catch((error) => console.error(error));
  };

  return (
    <div>
      <form onSubmit={handleAddImage}>
        <input
          type="text"
          value={imageName}
          onChange={(e) => setImageName(e.target.value)}
          placeholder="Image Name"
        />
        <input
          type="text"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="Image URL"
        />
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
