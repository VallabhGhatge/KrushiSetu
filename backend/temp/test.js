if (req.files.length > 0) {
  const plot = await Plot.findById(id);
  const updatedPhotos = [...plot.photos]; // create a copy of the original photos array

  // remove deleted images
  if (req.body.deletedImages) {
    req.body.deletedImages.forEach((image) => {
      const index = updatedPhotos.indexOf(image);
      if (index !== -1) {
        updatedPhotos.splice(index, 1);
      }
    });
  }

  // add new images
  updatedPhotos.push(...req.files.map((file) => file.path));

  photos = updatedPhotos;
} else {
  const plot = await Plot.findById(id);
  photos = plot.photos;
}
