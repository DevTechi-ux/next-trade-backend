const KiteTicker = require("kiteconnect").KiteTicker;

module.exports = (io, accessToken) => {
  const ticker = new KiteTicker({
    api_key: process.env.KITE_API_KEY,
    access_token: accessToken
  });

  ticker.on("connect", () => {
    console.log("Zerodha WebSocket connected");

    ticker.subscribe([256265]); // NIFTY 50 token
    ticker.setMode(ticker.modeFull, [256265]);
  });

  ticker.on("ticks", (ticks) => {
    io.emit("marketData", ticks);
  });

  ticker.on("disconnect", () => {
    console.log("Zerodha WebSocket disconnected");
  });

  ticker.connect();
};
