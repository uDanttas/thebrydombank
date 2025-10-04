const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Bot = require('../models/Bot');

// only master role allowed
router.use(auth, (req,res,next)=>{
  if(req.userRole !== 'master') return res.status(403).json({message:'forbidden'});
  next();
});

router.get('/clients', async (req,res)=>{
  const q = req.query.q || '';
  const users = await User.find({
    $or:[
      {name: new RegExp(q,'i')},
      {email: new RegExp(q,'i')},
      {cpf: new RegExp(q,'i')}
    ]
  }).select('-passwordHash');
  res.json(users);
});

router.get('/bots', async (req,res)=>{
  const bots = await Bot.find().populate('owner','name email');
  res.json(bots);
});

router.post('/bots/:id/meta', async (req,res)=>{
  const { id } = req.params;
  const { dailyGoal } = req.body;
  const bot = await Bot.findById(id);
  if(!bot) return res.status(404).json({message:'not_found'});
  bot.dailyGoal = Number(dailyGoal) || bot.dailyGoal;
  await bot.save();
  res.json(bot);
});

router.post('/pause-all', async (req,res)=>{
  await Bot.updateMany({}, {active:false});
  res.json({ok:true});
});

module.exports = router;
