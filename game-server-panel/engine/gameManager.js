const fs = require("fs");
const path = require("path");

const GAME_FILE = path.join(__dirname, "../game/games.json");

// baca data game
function loadGames() {
  return JSON.parse(fs.readFileSync(GAME_FILE, "utf-8"));
}

// simpan data game
function saveGames(data) {
  fs.writeFileSync(GAME_FILE, JSON.stringify(data, null, 2));
}

// ambil semua game
function listGames() {
  return loadGames();
}

// start game
function startGame(gameId) {
  const games = loadGames();
  if (!games[gameId]) return { error: "Game tidak ditemukan" };

  games[gameId].state = "ONLINE";
  games[gameId].running = true;
  saveGames(games);

  return { message: `${games[gameId].name} dijalankan` };
}

// stop game
function stopGame(gameId) {
  const games = loadGames();
  if (!games[gameId]) return { error: "Game tidak ditemukan" };

  games[gameId].state = "OFFLINE";
  games[gameId].running = false;
  saveGames(games);

  return { message: `${games[gameId].name} dihentikan` };
}

module.exports = {
  listGames,
  startGame,
  stopGame
};
