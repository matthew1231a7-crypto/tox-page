const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("TOX.PAGE IS LIVE 🔥");
});

app.listen(3000, () => console.log("running"));
