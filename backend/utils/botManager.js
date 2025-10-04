const Bot = require('../models/Bot');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// Simples manager que distribui lucro aos donos dos bots continuamente.
// WARNING: adapte a fórmula abaixo para refletir sua estratégia real de trading/roleta.

function calcularLucro(bot) {
  // Exemplo realista: calcula lucro por minuto com base na meta diária,
  // mas também aplica uma "chance" de ganho (não garantido).
  const minutosPorDia = 24 * 60;
  const basePerMinute = bot.dailyGoal / minutosPorDia;
  // Simples variabilidade: -20% a +40%
  const randFactor = 0.8 + Math.random() * 0.6;
  const lucro = +(basePerMinute * randFactor).toFixed(2);
  return lucro;
}

async function processBotsOnce() {
  const bots = await Bot.find({ active: true });
  for (const bot of bots) {
    try {
      const lucro = calcularLucro(bot);
      bot.totalProfit = (bot.totalProfit || 0) + lucro;
      await bot.save();
      const user = await User.findById(bot.owner);
      if (user) {
        user.balance = (user.balance || 0) + lucro;
        await user.save();
        await Transaction.create({ user: user._id, amount: lucro, type: 'bot_profit' });
      }
    } catch (err) {
      console.error('bot erro', err);
    }
  }
}

let intervalRef = null;
module.exports.startBots = () => {
  if (intervalRef) return;
  // roda a cada 60 segundos
  intervalRef = setInterval(processBotsOnce, 60 * 1000);
  // também roda uma vez imediatamente
  processBotsOnce().catch(console.error);
  console.log('Bot manager iniciado (processando bots a cada 60s)');
};
