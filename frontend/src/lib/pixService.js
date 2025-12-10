import apidata from "pix-apidata";

const apiKey = "uThFhy4vKOcrc/W6qNFpWPW5774=";
const apiServer = "apidata.accelpix.in";

export const initializePixData = async (setSymbols) => {
  apidata.callbacks.onTrade((trade) => {
    console.log("Trade update:", trade);
    setSymbols(prev => {
      const exists = prev.find(item => item.symbol === trade.symbol);
      if (exists) {
        return prev.map(item =>
          item.symbol === trade.symbol ? { ...item, ...trade } : item
        );
      }
      return [...prev, trade];
    });
  });

  await apidata.initialize(apiKey, apiServer);
  await apidata.stream.subscribeAll(["NIFTY-1"]); // Subscribe market data
};
