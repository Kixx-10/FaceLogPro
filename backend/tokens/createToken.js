const jwt=require("jsonwebtoken");
const expireTime=60*60*24*1
const createToken=(id)=>{
    return jwt.sign({id},process.env.SECRET_KEY,{expiresIn:expireTime})
}
module.exports=createToken