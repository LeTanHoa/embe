// routes/imageRoutes.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const imageController = require("../controllers/imageController");

// Lưu file trong RAM thay vì ổ đĩa
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/upload", upload.single("image"), imageController.uploadImage);
router.get("/", imageController.getImages);
router.delete("/:id", imageController.deleteImage);

module.exports = router;
