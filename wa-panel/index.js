const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Panel WhatsApp Bot Aktif");
});

app.listen(3000, () => {
  console.log("Server jalan di port 3000");
});
