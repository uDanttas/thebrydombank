const jwt = require('jsonwebtoken');
module.exports = (req,res,next)=>{
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({message:'no_auth'});
  const token = auth.split(' ')[1];
  try{
    const data = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = data.id;
    req.userRole = data.role;
    next();
  }catch(err){
    return res.status(401).json({message:'invalid_token'});
  }
};
