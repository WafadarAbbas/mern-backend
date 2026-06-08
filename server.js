const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { swaggerUi, swaggerSpec } = require("./swagger");
const errorHandler = require("./middleware/errorHandler");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/userRoutes");
const carInfoRoutes = require("./routes/carInfo");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    swaggerOptions: {
      persistAuthorization: true, 
    },
  })
);
app.use("/api/auth", authRoutes);
app.use(
  "/api/vehicle-types",
  require("./routes/vehicleTypeRoutes")
);
app.use("/api/contracts", require("./routes/contractRoutes"));
app.use("/api/carinfo", carInfoRoutes);
app.get("/", (req, res) => {
  res.send("Server chal raha hai 🚀");
});
app.use("/api/users", userRoutes);

app.use(errorHandler);
app.listen(5000, () => {
  console.log("Server running on port 5000");
});