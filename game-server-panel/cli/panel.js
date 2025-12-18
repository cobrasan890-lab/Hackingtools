#!/usr/bin/env node

const gameManager = require("../engine/gameManager");

const args = process.argv.slice(2);
const command = args[0];
const gameId = args[1];

switch (command) {
  case "list": {
    const games = gameManager.listGames();
    console.log("=== DAFTAR GAME SERVER ===");
    for (const id in games) {
      const g = games[id];
      console.log(
        `- ${id} | ${g.name} | ${g.state} | port ${g.port}`
      );
    }
    break;
  }

  case "start": {
    if (!gameId) {
      console.log("Gunakan: panel start <gameId>");
      break;
    }
    const result = gameManager.startGame(gameId);
    console.log(result.error || result.message);
    break;
  }

  case "stop": {
    if (!gameId) {
      console.log("Gunakan: panel stop <gameId>");
      break;
    }
    const result = gameManager.stopGame(gameId);
    console.log(result.error || result.message);
    break;
  }

  default:
    console.log(`
GAME SERVER PANEL CLI

Perintah:
  panel list
  panel start <gameId>
  panel stop <gameId>

Contoh:
  panel start minecraft
`);
}
