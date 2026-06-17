const mongoose=require("mongoose");
const atttendanceSchema=new mongoose.Schema({
    userID:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"UserData",
        required:true
    },
     emp_id:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true
    },
    department:{
        type:String,
        required:true
    },
    checkInTime:{
        type:Date,
        default:Date.now
    }
})
module.exports=mongoose.model("Attendance",atttendanceSchema)