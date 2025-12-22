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

/* --------------------
   Zerodha Setup
-------------------- */
const kite = new KiteConnect({
  api_key: process.env.KITE_API_KEY,
});

let accessToken = null;
let tickerStarted = false;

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
   Zerodha WebSocket
-------------------- */
function startZerodhaTicker() {
  if (!accessToken || tickerStarted) return;

  tickerStarted = true;

  const ticker = new KiteTicker({
    api_key: process.env.KITE_API_KEY,
    access_token: accessToken,
  });

  ticker.on("connect", () => {
    console.log("Zerodha WebSocket connected");

    // Example instrument tokens
    const tokens = [
      256265, // NIFTY 50
      260105, // BANKNIFTY
      738561, // RELIANCE
    ];

    ticker.subscribe(tokens);
    ticker.setMode(ticker.modeFull, tokens);
  });

  ticker.on("ticks", (ticks) => {
    // Broadcast to frontend
    io.emit("marketData", ticks);
  });

  ticker.on("disconnect", () => {
    console.log("Zerodha WebSocket disconnected");
    tickerStarted = false;
  });

  ticker.on("error", (err) => {
    console.error("Zerodha WebSocket error:", err);
    tickerStarted = false;
  });

  ticker.connect();
}

/* --------------------
   Socket.IO
-------------------- */
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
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

    // Check every 5s if Zerodha login is done
    setInterval(() => {
      if (accessToken && !tickerStarted) {
        startZerodhaTicker();
      }
    }, 5000);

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
