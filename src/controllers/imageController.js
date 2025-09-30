const cloudinary = require("../utils/cloudinary");
const Image = require("../models/image");
const fs = require("fs");

const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Upload lên Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path);

    // Lưu vào DB
    const newImage = new Image({
      url: result.secure_url,
      public_id: result.public_id,
    });
    await newImage.save();

    // Xóa file local
    fs.unlinkSync(req.file.path);

    res.status(201).json(newImage);
  } catch (error) {
    console.error("Lỗi upload:", error);
    res
      .status(500)
      .json({ message: "Error uploading image", error: error.message });
  }
};

const getImages = async (req, res) => {
  try {
    const images = await Image.find().sort({ createdAt: -1 });
    res.status(200).json(images);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error retrieving images", error: error.message });
  }
};
const deleteImage = async (req, res) => {
  try {
    const { id } = req.params; // _id trong MongoDB

    const image = await Image.findById(id);
    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }

    // Xóa trên Cloudinary
    await cloudinary.uploader.destroy(image.public_id);

    // Xóa trong MongoDB
    await image.deleteOne();

    res.json({ message: "Image deleted successfully" });
  } catch (error) {
    console.error("Lỗi delete:", error);
    res.status(500).json({ message: "Error deleting image", error: error.message });
  }
};

module.exports = {
  uploadImage,
  getImages,
  deleteImage
};
