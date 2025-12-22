require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const db = require("./models");

// Routes
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const instrumentRoutes = require("./routes/instrumentRoutes");
const orderRoutes = require("./routes/orderRoutes");

// Zerodha
const KiteConnect = require("kiteconnect").KiteConnect;
const KiteTicker = require("kiteconnect").KiteTicker;

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

/* --------------------
   Middleware
-------------------- */
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

/* --------------------
   Basic Route
-------------------- */
app.get("/", (req, res) => {
  res.send("NextTrade Backend (Zerodha) is running...");
});

/* --------------------
   API Routes
-------------------- */
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/instruments", instrumentRoutes);
app.use("/api/orders", orderRoutes);

/* --------------------
   Zerodha Setup
-------------------- */
const kite = new KiteConnect({
  api_key: process.env.KITE_API_KEY,
});

let accessToken = null;

/* --------------------
   Zerodha Auth Routes
-------------------- */

// STEP 1: Redirect user to Zerodha login
app.get("/auth/zerodha/login", (req, res) => {
  const loginURL = kite.getLoginURL();
  res.redirect(loginURL);
});

// STEP 2: Zerodha callback
app.get("/auth/zerodha/callback", async (req, res) => {
  try {
    const { request_token } = req.query;

    const session = await kite.generateSession(
      request_token,
      process.env.KITE_API_SECRET
    );

    accessToken = session.access_token;
    kite.setAccessToken(accessToken);

    console.log("Zerodha login successful");
    res.send("Zerodha login successful. You can close this tab.");
  } catch (err) {
    console.error("Zerodha auth error:", err);
    res.status(500).send("Zerodha authentication failed");
  }
});

/* --------------------
   Socket.IO
-------------------- */
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  let ticker = null;
  let subscribedTokens = [];

  const createTicker = () => {
    if (!accessToken) {
      socket.emit("error", "Zerodha access token not available.");
      return;
    }

    ticker = new KiteTicker({
      api_key: process.env.KITE_API_KEY,
      access_token: accessToken,
    });

    ticker.on("ticks", (ticks) => {
      // Emit ticks only to this specific client
      socket.emit("marketData", ticks);
    });

    ticker.on("connect", () => {
      console.log(`[${socket.id}] Zerodha WebSocket connected.`);
      if (subscribedTokens.length > 0) {
        ticker.subscribe(subscribedTokens);
        ticker.setMode(ticker.modeFull, subscribedTokens);
      }
    });

    ticker.on("disconnect", () => {
      console.log(`[${socket.id}] Zerodha WebSocket disconnected.`);
      ticker = null;
    });

    ticker.on("error", (err) => {
      console.error(`[${socket.id}] Zerodha WebSocket error:`, err);
    });

    ticker.connect();
  };

  socket.on("subscribe", (tokens) => {
    if (!Array.isArray(tokens)) {
      tokens = [tokens];
    }
    
    console.log(`[${socket.id}] Subscribing to tokens:`, tokens);
    subscribedTokens = [...new Set([...subscribedTokens, ...tokens])];

    if (!ticker) {
      createTicker();
    } else if (ticker.connected) {
      ticker.subscribe(tokens);
      ticker.setMode(ticker.modeFull, tokens);
    }
  });

  socket.on("unsubscribe", (tokens) => {
    if (!Array.isArray(tokens)) {
      tokens = [tokens];
    }
    console.log(`[${socket.id}] Unsubscribing from tokens:`, tokens);
    subscribedTokens = subscribedTokens.filter(t => !tokens.includes(t));

    if (ticker && ticker.connected) {
      ticker.unsubscribe(tokens);
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
    if (ticker) {
      ticker.disconnect();
      ticker = null;
    }
  });
});

/* --------------------
   Start Server
-------------------- */
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await db.sequelize.authenticate();
    console.log("MySQL connected");

    await db.sequelize.sync({ alter: true });
    console.log("Models synced");

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(
        `Login URL: http://localhost:${PORT}/auth/zerodha/login`
      );
    });
  } catch (err) {
    console.error("Server start failed:", err);
    process.exit(1);
  }
};

startServer();
7