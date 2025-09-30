const cloudinary = require("../utils/cloudinary");
const Image = require("../models/image");
const fs = require("fs");
const streamifier = require("streamifier");
const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Upload buffer trực tiếp lên Cloudinary
    const streamUpload = (req) => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "uploads" },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );
        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });
    };

    const result = await streamUpload(req);

    // Lưu DB
    const newImage = new Image({
      url: result.secure_url,
      public_id: result.public_id,
    });
    await newImage.save();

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
    res
      .status(500)
      .json({ message: "Error deleting image", error: error.message });
  }
};

module.exports = {
  uploadImage,
  getImages,
  deleteImage,
};
