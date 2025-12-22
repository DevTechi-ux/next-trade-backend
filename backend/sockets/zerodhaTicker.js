const KiteTicker = require("kiteconnect").KiteTicker;
const { tabs } = require("./tabs");
const instrumentService = require('../services/instrumentService');

// In-memory cache for instrument lookups
const token_symbol = {};
const symbol_token = {};

async function getInstrumentTokens(tradingSymbols) {
    const tokens = [];
    const unknownSymbols = tradingSymbols.filter(s => !symbol_token[s]);

    if (unknownSymbols.length > 0) {
        const instruments = await instrumentService.getInstruments();
        instruments.forEach(i => {
            const token = parseInt(i.instrument_token);
            token_symbol[token] = i.tradingsymbol;
            symbol_token[i.tradingsymbol] = token;
        });
    }

    for (const symbol of tradingSymbols) {
        if (symbol_token[symbol]) {
            tokens.push(symbol_token[symbol]);
        }
    }
    return tokens;
}


function normalizeMarketData(ticks) {
    return ticks.map(t => {
        const symbol = token_symbol[t.instrument_token];
        const last_price = t.last_price;
        const change = t.change;

        let chp = 0;
        if (last_price && change) {
            const prev_close = last_price - change;
            if (prev_close) {
                chp = (change / prev_close) * 100;
            }
        }

        return {
            ...t,
            symbol,
            ch: change,
            chp: chp.toFixed(2),
            ltp: last_price,
            high: t.ohlc?.high,
            low: t.ohlc?.low,
            open: t.ohlc?.open,
            close: t.ohlc?.close,
            bid: t.depth?.buy[0]?.price,
            ask: t.depth?.sell[0]?.price,
            time: t.last_trade_time ? new Date(t.last_trade_time).toLocaleTimeString() : '-',
        };
    });
}

let ticker = null;
let activeTab = "NSEFUT";
let subscribedTokens = [];
let isTickerConnected = false;
let currentAccessToken = null;
let ioHandlersRegistered = false;

function setSubscriptions(nextTokens) {
    if (!ticker) {
        return;
    }

    const normalizedTokens = (nextTokens || []).map(t => Number(t)).filter(t => Number.isFinite(t));

    if (subscribedTokens.length > 0) {
        ticker.unsubscribe(subscribedTokens);
    }

    if (normalizedTokens.length > 0) {
        ticker.subscribe(normalizedTokens);
        ticker.setMode(ticker.modeFull, normalizedTokens);
    }

    subscribedTokens = normalizedTokens;
}

async function subscribeToActiveTab() {
    const symbols = tabs[activeTab];
    if (!symbols || symbols.length === 0) {
        return;
    }

    const tokens = await getInstrumentTokens(symbols);
    if (tokens.length > 0 && ticker) {
        const normalizedTokens = tokens.map(t => Number(t)).filter(t => Number.isFinite(t));
        if (normalizedTokens.length === 0) {
            return;
        }
        if (subscribedTokens.length > 0) {
            ticker.unsubscribe(subscribedTokens);
        }
        ticker.subscribe(normalizedTokens);
        ticker.setMode(ticker.modeFull, normalizedTokens);
        subscribedTokens = normalizedTokens;
    }
}

module.exports = (io, accessToken) => {
    if (accessToken) {
        currentAccessToken = accessToken;
    }

    if (!ticker && currentAccessToken) {
        ticker = new KiteTicker({
            api_key: process.env.KITE_API_KEY,
            access_token: currentAccessToken
        });

        ticker.on("connect", () => {
            console.log("Zerodha WebSocket connected");
            isTickerConnected = true;
            subscribeToActiveTab();
        });

        ticker.on("ticks", (ticks) => {
            io.emit("marketData", normalizeMarketData(ticks));
        });

        ticker.on("disconnect", () => {
            console.log("Zerodha WebSocket disconnected");
            isTickerConnected = false;
        });

        if (!isTickerConnected) {
            ticker.connect();
        }
    }


    if (!ioHandlersRegistered) {
        ioHandlersRegistered = true;

        io.on("connection", (socket) => {
            socket.on("changeTab", async (tab) => {
                if (tab !== activeTab) {
                    activeTab = tab;
                    subscribeToActiveTab();
                }
            });

            socket.on("setSubscriptions", (tokens) => {
                if (!Array.isArray(tokens)) {
                    tokens = [tokens];
                }
                setSubscriptions(tokens);
            });

            socket.on("subscribe", (tokens) => {
                if (!Array.isArray(tokens)) {
                    tokens = [tokens];
                }
                const normalizedTokens = tokens.map(t => Number(t)).filter(t => Number.isFinite(t));
                const newTokens = normalizedTokens.filter(t => !subscribedTokens.includes(t));
                if (newTokens.length > 0 && ticker) {
                    subscribedTokens.push(...newTokens);
                    ticker.subscribe(newTokens);
                    ticker.setMode(ticker.modeFull, newTokens);
                }
            });
        });
    }
};
