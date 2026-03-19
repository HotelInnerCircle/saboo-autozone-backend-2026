const mongoose = require("mongoose");
const financeSchema = new mongoose.Schema(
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
    loan_amount: {
      type: String,
      require: true,
      trim: true,
    },
    loan_duration: {
      type: String,
      require: true,
      trim: true,
    },
    message: {
      type: String,

      trim: true,
    },
    outlet: {
      type: String,
      require: true,
      trim: true,
    },
    purchase_time: {
      type: String,
      require: true,
      trim: true,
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
      require: true,
      trim: true,
    },
    leadFrom: {
      type: String,
      default: "finance",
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
module.exports = mongoose.model("finance", financeSchema);
/*
name: "testing"
email: "testing@gmail.com"
mobile: "9998887774"
loan_amount: "500000"
loan_duration: "Immediately"
message: "testing"
outlet: "Gadwal"
purchase_time: "Immediately"
vehicle: "Dost i3"
*/



