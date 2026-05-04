const mineflayer = require('mineflayer');

const CONFIG = {
  host: 'barq.aternos.me',
  port: 25332,
  username: 'Marlowww',
  version: '1.21.11',
  reconnectDelay: 3000,
};

let bot = null;
let moveTimer = null;
let reconnecting = false;

function log(msg) {
  console.log(`[${new Date().toLocaleTimeString()}] ${msg}`);
}

function stopMove() {
  if (moveTimer) { clearInterval(moveTimer); moveTimer = null; }
}

function startMove() {
  stopMove();
  const dirs = ['forward', 'back', 'left', 'right'];
  let i = 0;
  let tick = 0;

  bot.setControlState('forward', true);

  moveTimer = setInterval(() => {
    if (!bot || !bot.entity) return;
    tick++;

    if (tick % 5 === 0) {
      dirs.forEach(d => bot.setControlState(d, false));
      i = (i + 1) % dirs.length;
      bot.setControlState(dirs[i], true);
      log(`↪ Yo'nalish: ${dirs[i]}`);
    }

    if (tick % 7 === 0) {
      bot.setControlState('jump', true);
      setTimeout(() => { if (bot) bot.setControlState('jump', false); }, 500);
    }

    if (tick % 4 === 0) {
      bot.look(Math.random() * Math.PI * 2, 0, false);
    }
  }, 1000);
}

function cleanup() {
  stopMove();
  if (bot) {
    try { bot.removeAllListeners(); bot.quit(); } catch(e) {}
    bot = null;
  }
}

function connect() {
  if (reconnecting) return;
  reconnecting = true;
  log(`🔌 Ulanilmoqda → ${CONFIG.host}:${CONFIG.port} | ${CONFIG.username} | v${CONFIG.version}`);

  try {
    bot = mineflayer.createBot({
      host: CONFIG.host,
      port: CONFIG.port,
      username: CONFIG.username,
      version: CONFIG.version,
      auth: 'offline',
      keepAlive: true,
      checkTimeoutInterval: 60000,
    });
  } catch(err) {
    log(`❌ Bot yaratib bo'lmadi: ${err.message}`);
    reconnecting = false;
    setTimeout(connect, CONFIG.reconnectDelay);
    return;
  }

  bot.once('spawn', () => {
    reconnecting = false;
    log('✅ Bot serverga kirdi!');

    setTimeout(() => {
      if (bot) { bot.chat('/gamemode creative'); log('📤 /gamemode creative'); }
    }, 2000);

    setTimeout(() => {
      startMove();
      log('🚶 Harakat boshlandi — to\'xtamasdan yuradi!');
    }, 3000);
  });

  bot.on('death', () => {
    log('💀 O\'ldi — qayta tug\'ilmoqda...');
    stopMove();
    setTimeout(() => {
      if (!bot) return;
      try { bot.respawn(); log('✅ Respawn!'); } catch(e) {}
      setTimeout(() => { if (bot && bot.entity) startMove(); }, 2000);
    }, 500);
  });

  bot.on('chat', (u, m) => log(`💬 ${u}: ${m}`));

  bot.on('kicked', (reason) => {
    let r = reason;
    try { r = JSON.parse(reason)?.text || reason; } catch(e) {}
    log(`⚠️ Kick: ${r}`);
    cleanup();
    reconnecting = false;
    setTimeout(connect, CONFIG.reconnectDelay);
  });

  bot.on('end', (reason) => {
    log(`🔌 Uzildi: ${reason}`);
    cleanup();
    reconnecting = false;
    setTimeout(connect, CONFIG.reconnectDelay);
  });

  bot.on('error', (err) => {
    log(`❌ Xato: ${err.message}`);
    cleanup();
    reconnecting = false;
    setTimeout(connect, CONFIG.reconnectDelay);
  });
}

module.exports = {
  getStatus: () => ({
    connected: !!(bot && bot.entity),
    username: CONFIG.username,
    host: CONFIG.host,
    port: CONFIG.port,
    version: CONFIG.version,
    health: bot ? bot.health : 0,
    food: bot ? bot.food : 0,
  })
};

connect();
