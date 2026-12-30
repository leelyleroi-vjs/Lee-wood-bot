
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <h1>FAMILY LEE AND WOOD ⚡</h1>
    <p>Bot server is running!</p>
    <p>Status: ONLINE 🟢</p>
  `);
});

app.get("/status", (req, res) => {
  res.json({
    bot: "FAMILY LEE AND WOOD",
    status: "ONLINE"
  });
});

app.listen(PORT, () => {
  console.log(`FAMILY LEE AND WOOD running on port ${PORT}`);
});
