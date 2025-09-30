const express = require("express");
const router = express.Router();
const multer = require("multer");
const imageController = require("../controllers/imageController");

const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("image"), imageController.uploadImage);
router.get("/", imageController.getImages);
router.delete("/:id", imageController.deleteImage);

module.exports = router;
