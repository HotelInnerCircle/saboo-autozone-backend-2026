const mongoose = require("mongoose")
const contactUsSchema = new mongoose.Schema({
name:{
    type:String,
    require:true,
    trim:true
},
email:{
    type:String,
    require:true,
    trim:true
},
mobile:{
    type:String,
    require:true,
    trim:true
},
subject:{
    type:String,
    enum:["Enquiry","Complaint","Feedback"],
    require:true
},
leadFrom : {
    type: String,
    default:"contactUs"
   },
desc :{
    type:String,
},
outlet:{
    type:String,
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
    require:true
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
}, { timestamps: true })
module.exports = mongoose.model("ContactUs", contactUsSchema);