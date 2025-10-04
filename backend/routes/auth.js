const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Register
router.post('/register', async (req,res)=>{
  try {
    const { name, email, password, role } = req.body;
    if(!email || !password || !name) return res.status(400).json({message:'missing'});
    const exists = await User.findOne({email});
    if(exists) return res.status(400).json({message:'user_exists'});
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);
    const user = await User.create({name,email,passwordHash:hash, role: role || 'client'});
    res.json({id:user._id, name:user.name, email:user.email, role:user.role});
  } catch(err){ console.error(err); res.status(500).json({error:'error'})}
});

// Login
router.post('/login', async (req,res)=>{
  try{
    const { email, password } = req.body;
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({message:'invalid_creds'});
    const ok = bcrypt.compareSync(password, user.passwordHash);
    if(!ok) return res.status(400).json({message:'invalid_creds'});
    const token = jwt.sign({id:user._id, role:user.role}, process.env.JWT_SECRET);
    res.json({token, user:{id:user._id, name:user.name, email:user.email, role:user.role}});
  }catch(err){console.error(err); res.status(500).json({error:'error'})}
});

module.exports = router;
