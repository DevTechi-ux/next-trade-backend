const express = require("express");
const router = express.Router();
const kite = require("../config/kite");

let accessToken = null;

/**
 * STEP 1: Redirect to Zerodha login
 */
router.get("/login", (req, res) => {
  const loginUrl = kite.getLoginURL();
  res.redirect(loginUrl);
});

/**
 * STEP 2: Zerodha callback
 */
router.get("/callback", async (req, res) => {
  try {
    const { request_token } = req.query;

    const session = await kite.generateSession(
      request_token,
      process.env.KITE_API_SECRET
    );

    accessToken = session.access_token;
    kite.setAccessToken(accessToken);

    res.send("Zerodha login successful. You can close this window.");
  } catch (err) {
    console.error(err);
    res.status(500).send("Login failed");
  }
});

module.exports = { router, kite, getAccessToken: () => accessToken };
