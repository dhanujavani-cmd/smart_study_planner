const mongoose = require('mongoose');
const StudySession = require('../models/StudySession');

function ownedQuery(id,userId){return {_id:id,user:userId};}
exports.getSessions = async(req,res,next)=>{
  try{const sessions=await StudySession.find({user:req.user._id}).sort({studyDate:1,reminderTime:1});res.json({sessions});}
  catch(e){next(e);}
};
exports.getTodaySessions = async(req,res,next)=>{
  try{
    const now=new Date();const start=new Date(now.getFullYear(),now.getMonth(),now.getDate());const end=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
    const sessions=await StudySession.find({user:req.user._id,studyDate:{$gte:start,$lt:end}}).sort({reminderTime:1});
    res.json({sessions});
  }catch(e){next(e);}
};
exports.getSession = async(req,res,next)=>{
  try{if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({message:'Invalid session id'});
    const session=await StudySession.findOne(ownedQuery(req.params.id,req.user._id));
    if(!session)return res.status(404).json({message:'Study session not found'});res.json({session});
  }catch(e){next(e);}
};
exports.createSession = async(req,res,next)=>{
  try{const {subject,topic,studyDate,duration,reminderTime,status}=req.body;
    const session=await StudySession.create({subject,topic,studyDate,duration,reminderTime,status,user:req.user._id});
    res.status(201).json({message:'Study session created',session});
  }catch(e){if(e.name==='ValidationError')return res.status(400).json({message:e.message});next(e);}
};
exports.updateSession = async(req,res,next)=>{
  try{if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({message:'Invalid session id'});
    const allowed=['subject','topic','studyDate','duration','reminderTime','status'];const updates={};
    for(const key of allowed)if(req.body[key]!==undefined)updates[key]=req.body[key];
    const session=await StudySession.findOneAndUpdate(ownedQuery(req.params.id,req.user._id),updates,{new:true,runValidators:true});
    if(!session)return res.status(404).json({message:'Study session not found'});res.json({message:'Study session updated',session});
  }catch(e){if(e.name==='ValidationError')return res.status(400).json({message:e.message});next(e);}
};
exports.updateStatus = async(req,res,next)=>{
  try{const {status}=req.body;if(!['Pending','Completed'].includes(status))return res.status(400).json({message:'Status must be Pending or Completed'});
    const session=await StudySession.findOneAndUpdate(ownedQuery(req.params.id,req.user._id),{status},{new:true,runValidators:true});
    if(!session)return res.status(404).json({message:'Study session not found'});res.json({message:'Session status updated',session});
  }catch(e){next(e);}
};
exports.deleteSession = async(req,res,next)=>{
  try{const session=await StudySession.findOneAndDelete(ownedQuery(req.params.id,req.user._id));
    if(!session)return res.status(404).json({message:'Study session not found'});res.json({message:'Study session deleted'});
  }catch(e){next(e);}
};
