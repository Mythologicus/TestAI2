const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const healthCheckRoutes = require("./routes/healthcheck");
const itemRoutes = require("./routes/items");

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/healthcheck", healthCheckRoutes);
app.use("/api/items", itemRoutes);

app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});
