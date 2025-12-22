const KiteConnect = require("kiteconnect").KiteConnect;

const kite = new KiteConnect({
  api_key: process.env.KITE_API_KEY
});

module.exports = kite;
