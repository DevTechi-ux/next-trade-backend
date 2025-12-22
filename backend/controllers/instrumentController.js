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

module.exports = {
  getInstrumentsByExchange,
};
