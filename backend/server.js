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

const zerodhaTicker = require("./sockets/zerodhaTicker");

// Register Socket.IO listeners immediately. Ticker will connect once accessToken is available.
zerodhaTicker(io, accessToken);

/* --------------------
   Zerodha Auth Routes
-------------------- */

// STEP 1: Redirect user to Zerodha login
app.get("/auth/zerodha/login", (req, res) => {
  try {
    const loginURL = kite.getLoginURL();
    console.log("Generated Zerodha login URL:", loginURL);
    res.redirect(loginURL);
  } catch (error) {
    console.error("Error generating Zerodha login URL:", error);
    res.status(500).send("Error generating Zerodha login URL. Check your KITE_API_KEY.");
  }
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

    // Re-initialize the Zerodha ticker with the new accessToken
    zerodhaTicker(io, accessToken);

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