const instrumentService = require('../services/instrumentService');

const getInstrumentsByExchange = async (req, res) => {
  try {
    const { exchange } = req.params;
    const instruments = await instrumentService.getInstruments(exchange);
    res.json(instruments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to get instruments' });
  }
};

const searchInstruments = async (req, res) => {
    try {
        const { query } = req.params;
        const instruments = await instrumentService.searchInstruments(query);
        res.json(instruments);
    } catch (error) {
        res.status(500).json({ message: 'Failed to search instruments' });
    }
};

const getMarketWatchInstruments = async (req, res) => {
  try {
    const { tab } = req.params;
    const pageRaw = Number(req.query.page);
    const pageSizeRaw = Number(req.query.pageSize);
    const page = Number.isFinite(pageRaw) ? Math.max(pageRaw, 1) : 1;
    const pageSize = Number.isFinite(pageSizeRaw) ? Math.min(Math.max(pageSizeRaw, 1), 200) : 10;

    const instruments = await instrumentService.getInstruments();

    let filtered = instruments;

    if (tab === 'NSE-EQ') {
      filtered = instruments.filter(i => i.exchange === 'NSE' && i.instrument_type === 'EQ');
    } else if (tab === 'NSEFUT') {
      filtered = instruments.filter(i => i.segment === 'NFO-FUT');
    } else if (tab === 'NSEOPT') {
      filtered = instruments.filter(i => i.segment === 'NFO-OPT');
    } else if (tab === 'MCXFUT') {
      filtered = instruments.filter(i => i.exchange === 'MCX' && i.instrument_type === 'FUT');
    } else if (tab === 'MCXOPT') {
      filtered = instruments.filter(i => i.exchange === 'MCX' && (i.instrument_type === 'CE' || i.instrument_type === 'PE'));
    } else if (tab === 'BSE-FUT') {
      filtered = instruments.filter(i => i.exchange === 'BFO' && i.segment === 'BFO-FUT');
    } else if (tab === 'BSE-OPT') {
      filtered = instruments.filter(i => i.exchange === 'BFO' && i.segment === 'BFO-OPT');
    }

    const total = filtered.length;
    const startIndex = (page - 1) * pageSize;
    const items = filtered.slice(startIndex, startIndex + pageSize);

    res.json({ items, total, page, pageSize });
  } catch (error) {
    res.status(500).json({ message: 'Failed to get marketwatch instruments' });
  }
};

module.exports = {
  getInstrumentsByExchange,
  searchInstruments,
  getMarketWatchInstruments,
};
