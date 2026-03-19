const mongoose = require("mongoose")
const callBackSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email :{
        type:String,
        require:true
    },
    mobile:{
        type:String,
        require:true
    },
    leadFrom : {
        type: String,
        default:"callBacks"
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
},{ timestamps: true })
    module.exports = mongoose.model("callBack", callBackSchema);






/* 
email: "testing@gmail.com"
mobile: "9998887774"
name: "testing"
*/