const mongoose = require("mongoose");
const onRoadPriceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      require: true,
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
    vehicle: {
      type: String,
      enum: [
        "Bada Dost i4",
        "DOST XL",
        "DOST + XL",
        "MiTR School Bus",
        "MiTR Staff Bus",
        "PARTNER 4-TYRE",
        "PARTNER 6-TYRE",
        "SAATHI",
        "BADA DOST I2",
        "BADA DOST I3+ WITH LNT",
        "BADA DOST I3+XL",
        "BADA DOST I3+",
        "BADA DOST I5",
        "BADA DOST I5+",
        "BADA DOST I5 XL",
        "BADA DOST I6",
        "DOST + XL CNG",
        "DOST CNG",
        "DOST PLUS CNG",
      ],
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
    },
    enquiry: {
      type: String,
      enum: ["Get On Road Price", "Book A Test Drive"],
    },
    leadFrom: {
      type: String,
      default: "OnRoadPrice",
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
module.exports = mongoose.model("onRoadPrice", onRoadPriceSchema);




