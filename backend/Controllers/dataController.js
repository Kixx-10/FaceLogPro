const UserData = require("../Models/data");
const { euclideanDistance } = require("../utils/faceUtils");
const Attendance=require("../Models/attendance");

const dataController = {
  //Enroll New
getData: async (req, res) => {
  const { name, emp_id, department, faceDescriptor } = req.body;
  try {
    const newUserData = new UserData({
      name,
      emp_id,
      department,
      faceDescriptor: Array.from(faceDescriptor), 
    });
    await newUserData.save();
    res
      .status(201)
      .json({ message: "Data saved successfully", data: newUserData });
  } catch (err) {
    console.error("Error saving data:", err);
    res.status(500).json({ error: "Failed to save data" });
  }
},

  // CheckIN
 checkIn: async (req, res) => {
  const { faceDescriptor } = req.body;

  try {
    // ✅ Check input first
    if (!faceDescriptor) {
      return res.status(400).json({ message: "Face descriptor missing" });
    }

    const users = await UserData.find();
    let matchedUser = null;
    let minDistance = 999;

    users.forEach((user) => {
      const distance = euclideanDistance(faceDescriptor, user.faceDescriptor);
      if (distance < minDistance) {
        minDistance = distance;
        matchedUser = user;
      }
    });

    // No match found
    if (!matchedUser || minDistance >= 0.6) {
      return res.status(404).json({ message: "No matching user found" });
    }

    // Today range
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Check duplicate
    const existing = await Attendance.findOne({
      userID: matchedUser._id,
      checkInTime: { $gte: today, $lt: tomorrow },
    });

    if (existing) {
      return res.status(400).json({
        message: "Already checked in today",
      });
    }

    // Save attendance
    await Attendance.create({
      userID: matchedUser._id,
      emp_id: matchedUser.emp_id,
      name: matchedUser.name,
      department: matchedUser.department,
      checkInTime: new Date(),
    });

    return res.status(200).json({
      message: "Check-in successful",
      user: matchedUser,
    });

  } catch (err) {
    console.error("Check-in error:", err);
    return res.status(500).json({ error: "Check-in failed" });
  }
},

// Dashboard
getTotalCheckIn:async(req,res)=>{
  try{
    const totalUsers=await UserData.find();
    res.status(200).json({users:totalUsers})
  }
  catch(err){
    console.error("Error fetching total check-ins:", err);
    res.status(500).json({error:"Failed to fetch total check-ins"})
  }
}
};

module.exports = dataController;