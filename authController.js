const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

function createToken(userId) {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing in server/.env');
  return jwt.sign({id:userId},process.env.JWT_SECRET,{expiresIn:'7d'});
}
exports.register = async (req,res,next) => {
  try {
    const {name,email,password}=req.body;
    if(!name?.trim()||!email?.trim()||!password) return res.status(400).json({message:'Name, email and password are required'});
    if(password.length<6) return res.status(400).json({message:'Password must be at least 6 characters'});
    const normalizedEmail=email.trim().toLowerCase();
    if(await User.findOne({email:normalizedEmail})) return res.status(409).json({message:'An account with this email already exists'});
    const hashed=await bcrypt.hash(password,12);
    const user=await User.create({name:name.trim(),email:normalizedEmail,password:hashed});
    return res.status(201).json({message:'Registration successful',token:createToken(user._id),user:{id:user._id,name:user.name,email:user.email}});
  } catch(error){if(error.code===11000)return res.status(409).json({message:'Email already registered'});next(error);}
};
exports.login = async (req,res,next) => {
  try {
    const {email,password}=req.body;
    if(!email?.trim()||!password)return res.status(400).json({message:'Email and password are required'});
    const user=await User.findOne({email:email.trim().toLowerCase()});
    if(!user||!(await bcrypt.compare(password,user.password)))return res.status(401).json({message:'Invalid email or password'});
    return res.json({message:'Login successful',token:createToken(user._id),user:{id:user._id,name:user.name,email:user.email}});
  }catch(error){next(error);}
};
