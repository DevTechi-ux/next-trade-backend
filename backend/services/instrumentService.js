const axios = require('axios');
const csv = require('csv-parser');
const { Readable } = require('stream');
const zlib = require('zlib');

let instruments = [];
let lastFetched = null;

const fetchInstruments = async () => {
  // Cache for 1 day
  if (lastFetched && (new Date() - lastFetched) < 24 * 60 * 60 * 1000) {
    return;
  }

  try {
    const response = await axios.get('https://api.kite.trade/instruments', {
      responseType: 'arraybuffer',
      headers: {
        'Accept-Encoding': 'gzip,deflate,identity'
      }
    });

    const buffer = Buffer.from(response.data);
    const isGzip = buffer.length >= 2 && buffer[0] === 0x1f && buffer[1] === 0x8b;
    const csvData = isGzip ? zlib.gunzipSync(buffer).toString('utf8') : buffer.toString('utf8');

    const results = [];
    const stream = Readable.from(csvData);

    await new Promise((resolve, reject) => {
      stream
        .pipe(csv())
        .on('data', (data) => {
          if (data && data.instrument_token) {
            const token = Number(data.instrument_token);
            results.push({
              ...data,
              instrument_token: Number.isFinite(token) ? token : data.instrument_token,
            });
          }
        })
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

const searchInstruments = async (query) => {
    await fetchInstruments();
    if (!query) {
        return [];
    }
    const lowerCaseQuery = query.toLowerCase();
    return instruments.filter(inst =>
        inst.tradingsymbol.toLowerCase().includes(lowerCaseQuery) ||
        inst.name.toLowerCase().includes(lowerCaseQuery)
    );
};

module.exports = {
  getInstruments,
  searchInstruments,
};
