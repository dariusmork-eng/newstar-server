const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: process.env.PORT || 3000 });

let players = {};

wss.on("connection", ws => {
  let id = Math.random();

  players[id] = { x: 0, y: 0 };

  ws.on("message", msg => {
    players[id] = JSON.parse(msg);

    wss.clients.forEach(c => {
      if (c.readyState === 1) {
        c.send(JSON.stringify(players));
      }
    });
  });

  ws.on("close", () => delete players[id]);
});
