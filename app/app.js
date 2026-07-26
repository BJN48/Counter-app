const express = require("express");
const { createClient } = require("redis");

const app = express();
const PORT = 3000;

const redisClient = createClient({
  url: "redis://127.0.0.1:6379",
});

redisClient.on("error", (err) => console.log("Redis Error:", err));

(async () => {
  await redisClient.connect();
})();

app.get("/", async (req, res) => {
  const count = await redisClient.incr("visits");

  res.send(`
    <h1>Hello World!</h1>
    <h2>Visitors: ${count}</h2>
  `);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
