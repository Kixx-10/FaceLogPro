const bcrypt = require("bcrypt");
const registrationData = require("../Models/registrationData");
const createToken = require("../tokens/createToken");

const registrationControllers = {
  //for sign up
  signUp: async (req, res) => {
    try {
      const { name, email, password } = req.body;
      const userInfo = await registrationData.findOne({ email });

      if (userInfo) {
        return res.status(400).json({ message: "User already exists" });
      }
      const salt = await bcrypt.genSalt();
      const hashedPassword = await bcrypt.hash(password, salt);
      const newUser = new registrationData({
        name,
        email,
        password: hashedPassword,
      });
      await newUser.save();
      const token = createToken(newUser._id);

      res.cookie("jwt", token, {httpOnly: true,sameSite:"lax",maxAge: 24 * 60 * 60 * 1000, });
      return res.status(201).json({
        message: "User registered successfully",
        newUser: { id: newUser._id, name: newUser.name, email: newUser.email },
        token,
      });
    } catch (error) {
      console.error(error); 
      res.status(500).json({ message: "Internal server error" });
    }
  },
  //for sign in
  signIn: async (req, res) => {
    try {
      const { email, password } = req.body;
      const userInfo = await registrationData.findOne({ email });
      if (!userInfo) {
        return res.status(400).json({ message: "User not matched!" });
      }
      const isPasswordValid = await bcrypt.compare(password, userInfo.password);
      if (!isPasswordValid) {
        return res.status(400).json({ message: "Wrong password!" });
      }
      const token = createToken(userInfo._id);

      res.cookie("jwt", token, {httpOnly: true,sameSite:"lax",maxAge: 24 * 60 * 60 * 1000, });
      return res.status(200).json({
        message: "User Login successfully",
        userInfo: { id: userInfo._id, name: userInfo.name, email: userInfo.email },
        token,
      });
      //res.status(200).json({ message: "Login successful!" });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  },
  logout:async(req,res)=>{
    res.cookie("jwt","",{maxAge:1}) //delete token
    return res.json({Message:"Logout Process Success!"})
  }
};
module.exports = registrationControllers;
