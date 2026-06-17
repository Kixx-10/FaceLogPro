const Attendance=require("../Models/attendance");

const attendanceControllers={
    createAttendance:async(req,res)=>{
        const{userID,emp_id,name,department,checkInTime}=req.body;
        try{
            const newAttendance=new Attendance({
                userID,
                emp_id,
                name,
                department,
                checkInTime
            })
            await newAttendance.save();
            res.status(201).json({message:"Attendance recorded successfully",data:newAttendance})
        }
        catch(err){
            console.error("Error recording attendance:",err);
            res.status(500).json({error:"Failed to record attendance"})
        }
    },
    
    attendance:async(req,res)=>{
        try{
            const today=new Date();
            today.setHours(0,0,0,0);
            const tomorrow=new Date(today);
            tomorrow.setDate(tomorrow.getDate()+1);
            const attendances=await Attendance.find({
                checkInTime:{
                    $gte:today,
                    $lt:tomorrow
                }
            });
            res.status(200).json({message:"Today's check-ins retrieved successfully",attendances});
        }
        catch(err){
            console.error("Error fetching today's check-ins:",err);
            res.status(500).json({error:"Failed to fetch today's check-ins"});
        }
    }

}
module.exports=attendanceControllers;