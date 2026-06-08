const mongoose = require("mongoose");

const contractSchema = new mongoose.Schema(
  {
    id: {
  type: Number,
  unique: true,
  index: true,
},
    sellerUserId: Number,
    sellerUserFullName: String,
    sellerDealStatus: String,
    sellerDealActive: Boolean,
    sellerDealComplete: Boolean,

    vehicleTypeOptionId: Number,
    
    vehicleTypeOptionName: String,

    carInfoId: Number,
    carInfoRegistrationNo: String,
    carInfoVehicleDesignation: String,
    carInfoTradeName: String,
    carInfoYearModel: String,
    carInfoVehicleYears: Number,

    buyerUserId: Number,
    buyerDealStatus: String,
    buyerDealConnected: Boolean,
    buyerDealConfirmed: Boolean,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contract", contractSchema);