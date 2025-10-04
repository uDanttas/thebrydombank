const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Bot = require('../models/Bot');
const Transaction = require('../models/Transaction');

router.get('/me', auth, async (req,res)=>{
  const user = await User.findById(req.userId).select('-passwordHash');
  res.json(user);
});

router.get('/bots', auth, async (req,res)=>{
  const bots = await Bot.find({owner:req.userId});
  res.json(bots);
});

router.post('/withdraw', auth, async (req,res)=>{
  const { amount } = req.body;
  const user = await User.findById(req.userId);
  if(!user) return res.status(404).json({message:'not_found'});
  if(amount <= 0 || amount > user.balance) return res.status(400).json({message:'invalid_amount'});
  user.balance -= amount;
  await user.save();
  await Transaction.create({user:user._id, amount, type:'withdraw'});
  res.json({balance:user.balance});
});

module.exports = router;
