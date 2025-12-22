const axios = require('axios');
const csv = require('csv-parser');
const { Readable } = require('stream');

let instruments = [];
let lastFetched = null;

const fetchInstruments = async () => {
  // Cache for 1 day
  if (lastFetched && (new Date() - lastFetched) < 24 * 60 * 60 * 1000) {
    return;
  }

  try {
    // The Kite API returns a gzipped CSV. For this example, we'll assume
    // we have a way to get the plain CSV content.
    // In a real scenario, you would need to handle the gzipped response.
    // const response = await axios.get('https://api.kite.trade/instruments');

    // MOCK DATA - In a real implementation, you would fetch and parse the CSV
    // from the Zerodha Kite API.
    const csvData = `instrument_token,exchange_token,tradingsymbol,name,last_price,expiry,strike,tick_size,lot_size,instrument_type,segment,exchange
123,456,NIFTY,NIFTY 50,18000,2025-12-31,0,0.05,50,EQ,NSE,NSE
456,789,BANKNIFTY,BANK NIFTY,40000,2025-12-31,0,0.05,25,EQ,NSE,NSE
789,123,RELIANCE,RELIANCE INDUSTRIES,2500,2025-12-31,0,0.05,1,EQ,NSE,NSE
111,222,SENSEX,SENSEX,60000,2025-12-31,0,0.05,10,EQ,BSE,BSE
333,444,SBIN,STATE BANK OF INDIA,500,2025-12-31,0,0.05,1,EQ,BSE,BSE
555,666,GOLD,GOLD,50000,2025-12-31,0,1,1,MCX,MCX,MCX
777,888,SILVER,SILVER,70000,2025-12-31,0,1,1,MCX,MCX,MCX
999,111,EURUSD,EUR/USD,1.1,2025-12-31,0,0.0001,1,FOREX,FOREX,FOREX
222,333,BTC,BITCOIN,30000,2025-12-31,0,0.01,1,CRYPTO,CRYPTO,CRYPTO
`;

    const results = [];
    const stream = Readable.from(csvData);

    await new Promise((resolve, reject) => {
      stream
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => {
          instruments = results;
          lastFetched = new Date();
          resolve();
        })
        .on('error', (error) => reject(error));
    });

  } catch (error) {
    console.error('Failed to fetch or parse instruments:', error);
    // Load a fallback or mock data if the API fails
    if (instruments.length === 0) {
        // You can define some default instruments here
    }
  }
};

const getInstruments = async (exchange) => {
  await fetchInstruments();
  if (!exchange) {
    return instruments;
  }
  return instruments.filter((inst) => inst.exchange.toUpperCase() === exchange.toUpperCase());
};

module.exports = {
  getInstruments,
};
