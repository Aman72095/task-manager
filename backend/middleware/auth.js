const jwt = require("jsonwebtoken");

module.exports = (req,res,next)=>{
  const token = req.header("Authorization");
  if(!token) return res.send("No token");

  const verified = jwt.verify(token,"secret");
  req.user = verified;
  next();
};