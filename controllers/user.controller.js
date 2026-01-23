const blacklistTokenModel = require('../models/blacklistToken.model');
const userModel = require('../models/user.model');
const useServices = require('../services/user.service');
const{validationResult} = require('express-validator');

 module.exports.registerUser = async( req, res, next) =>{
  const error = validationResult(req);
  if (!error.isEmpty()){
    return res.status(400).json({errors:errors.array()});
  }
  
   const{fullname , lastname , email , password} = req.body;
   const hashPassword = await userModel.hashPassword(password);
   const user = await userService.createUser({
     firstname:fullname.firstname,
     lastname: fullname.lastname,
     email,
     password:hashPassword
   });
   const token = user.generateAuthtoken();
   res.status(201).json({token,user});
 module.exports.loginUser = async(req,res,next)=>{
  const error = validationResult(req);
  if (!error.isEmpty()){
    return res.status(400).json({errors:errors.array()});
  }
  const{email , password} = req.body;
  const user = await userModel.findOne({email}).select('+password');
  if(!user){
    return res.status(401).json({message:'invalid email or password'})
  }
  const isMatch = await user.comparePassword(password);
  if(!isMatch){
    return res.status(401).json({message:'invalid email or password'})
  }
   const token = user.generateAuthtoken();
   res.cookie('token',token);
   res.status(200).json({token,user});
}
module.exports.getUserProfile = async(req,res,next) => {
 req.status(200).json(req.user);
}
module.exports.logoutUser = async(req,res,next) => {
  res.clearCookie('token');
  const token = req.cookies.token || req.headers.authorization.split('')[1];
  await blacklistTokenModel.create({token});
 req.status(200).json({message:'Logged out'});
 
}
}