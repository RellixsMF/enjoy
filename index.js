const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const botModule = require('./bot');

app.get('/', (req, res) => {
  const s = botModule.getStatus();
  res.send(`
    <html><head><title>Bot Status</title>
    <meta http-equiv="refresh" content="10">
    </head>
    <body style="background:#0a0a0a;color:#00ff88;font-family:monospace;padding:30px">
      <h2>🤖 Minecraft AFK Bot</h2>
      <p>Status: <b>${s.connected ? '✅ ONLINE' : '❌ OFFLINE'}</b></p>
      <p>Nick: <b>${s.username}</b></p>
      <p>Server: <b>${s.host}:${s.port}</b></p>
      <p>Versiya: <b>${s.version}</b></p>
      <p>Health: <b>${s.health}/20</b></p>
      <p>Food: <b>${s.food}/20</b></p>
      <p>Vaqt: <b>${new Date().toLocaleString()}</b></p>
      <p style="color:#888;font-size:12px">Sahifa har 10 sekundda yangilanadi</p>
    </body></html>
  `);
});

app.get('/ping', (req, res) => {
  res.json({ status: 'alive', time: Date.now() });
});

app.listen(PORT, () => {
  console.log(`[Web] http://localhost:${PORT} da ishlamoqda`);
});
