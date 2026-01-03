const express = require("express");
const cors = require("cors");

const cropRoutes = require("./routes/cropRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/crops", cropRoutes);

module.exports = app;
