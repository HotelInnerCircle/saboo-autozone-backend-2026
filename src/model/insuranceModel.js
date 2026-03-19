const mongoose = require("mongoose");
const insuranceSchema = new mongoose.Schema({
  name: {
    type: String,
    require: true,
    trim: true,
  },
  mobile: {
    type: String,
    require: true,
    trim: true,
  },
  email: {
    type: String,
    trim: true,
  },
  model: {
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
  insurancecompany: {
    type: String,
    require: true,
    trim: true,
  },
  policynumber: {
    type: String,
    require: true,
    trim: true,
  },
  registerationnumber:{
    type: String,
    require: true,
    trim: true,
  },
  registerationyear:{
    type:String,
    require:true,
    trim:true
  },
  insuranceexpiry:{
    type:String,
    require:true,
    trim:true
  },
  claim:{
    type:String,
    enum: ["Yes", "No"],
    require:true
  },
  leadFrom : {
    type: String,
    default:"insurance"
   },
  date:{
    type: String,
},
time :{
    type:String,
},
isDeleted: {
    type: Boolean,
    default: false
},
deletedAt: {
    type: Date
},
},{timestamps:true});

module.exports = mongoose.model("insurance", insuranceSchema);

/*
name: "testing"
mobile: "9998887774"
model: "Bada Dost i1"
email: "testing@gmail.com"
insurancecompany: "testing"
policynumber: "77777"
registerationnumber: "9999999999"
registerationyear: "2022-02-01"
insuranceexpiry: "2023-06-23"
claim: "Yes"

*/


