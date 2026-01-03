const express = require("express");
const {
  getAllCrops,
  getCropByName,
  addCrop
} = require("../controllers/cropController");

const router = express.Router();

router.get("/", getAllCrops);
router.get("/:name", getCropByName);
router.post("/", addCrop);

module.exports = router;
