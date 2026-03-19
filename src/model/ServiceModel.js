const mongoose = require("mongoose");
const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      require: true,
      trim: true,
    },
    mobile: {
      type: String,
      require: true,
      trim: true,
    },

    outlet: {
      type: String,
      enum: [
        "Attapur",
        "Gadwal",
        "Jodimetla",
        "Kukatpally",
        "LB Nagar",
        "Mahbubnagar",
        "Nagaram",
        "Kalwakurthy",
        "Siddipet",
        "Sangareddy",
        "Uppal",
        "Vikarabad",
      ],
      require: true,
    },
    pick_up: {
      type: String,
      enum: ["Yes", "No"],
      require: true,
    },
    vehicle: {
      type: String,
      enum: [
         "Saathi",
         "Bada Dost i2",
         "Bada Dost i4",
         "Bada Dost i5",
         "Bada Dost i5 XL",
         "Bada Dost i5+",
         "Bada Dost i6",
         "BADA DOST i3+",
         "Bada Dost i3+XL",
         "BADA DOST i3+ with LNT",
         "Dost XL",
         "Dost+ XL",
         "Dost CNG",
         "Dost+ CNG",
         "Dost + XL CNG",
         "Partner",
         "MiTR School Bus",
         "MiTR Staff Bus",
      ],
    },
    leadFrom: {
      type: String,
      default: "service",
    },
    date: {
      type: String,
    },
    time: {
      type: String,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("service", serviceSchema);

/*
email:"testing@gmail.com"
mobile: "9998887774"
name: "testing"
outlet: "Gadwal"
pick_up: "No"
vehicle: "Bada Dost i4"
*/



