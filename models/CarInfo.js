const mongoose = require("mongoose");

const carInfoSchema = new mongoose.Schema(
  {
    carInfoVehicleDesignation: String,
    carInfoTradeName: String,
    carInfoYearModel: String,
    carInfoVehicleYears: Number,

    carInfoRegistrationDate: Date,
    carInfoNumberOfUsers: Number,
    carInfoWaxelbarge: Boolean,
    carInfoFourWheelDrive: Boolean,
    carInfoFuel: String,
    carInfoElectricVehicleConfiguration: String,

    carInfoInspectionDate: Date,
    carInfoDispensationInspectionGroup: String,
    carInfoInspectionGroup: String,
    carInfoFeedingStall: String,
    carInfoInspectionStation: String,
    carInfoInspectionProgramCode: String,

    carInfoPreviousInspectionDate: Date,
    carInfoPreviousInspectionProgramCode: String,

    carInfoTax: Number,
    carInfoMalus: Number,

    carValuationBySeller: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CarInfo", carInfoSchema);