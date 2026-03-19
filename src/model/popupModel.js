const mongoose = require("mongoose")
const popupSchema = new mongoose.Schema({
    number:{
    type:Number,
    require:true,
    trim:true
},
leadFrom : {
    type: String,
    default:"popup"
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
module.exports = mongoose.model('popup', popupSchema)