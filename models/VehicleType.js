const mongoose = require("mongoose");

const vehicleTypeSchema = new mongoose.Schema({
  id: {
    type: Number,
    unique: true,
  },

  name: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model(
  "VehicleType",
  vehicleTypeSchema
);