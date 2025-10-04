const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routers
const authRouter = require('./routes/auth');
const clientRouter = require('./routes/client');
const masterRouter = require('./routes/master');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {useNewUrlParser:true, useUnifiedTopology:true})
  .then(()=> console.log('MongoDB conectado'))
  .catch(err => console.error('MongoDB error', err));

app.use('/api/auth', authRouter);
app.use('/api/client', clientRouter);
app.use('/api/master', masterRouter);

// Start bots manager
const { startBots } = require('./utils/botManager');
startBots();

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log('Servidor rodando na porta', PORT));
