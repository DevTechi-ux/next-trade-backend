  import React, { useEffect, useState } from "react";
  import { FaSearch } from "react-icons/fa";
  import { io } from "socket.io-client";

  const socket = io("http://localhost:5000", {
    transports: ["websocket"],
  });



  const MarketWatch = () => {
    const tabs = [
      "NSEFUT","NSEOPT","MCXFUT","MCXOPT",
      "NSE-EQ","BSE-FUT","BSE-OPT",
      "CRYPTO","FOREX","COMEX","GLOBALINDEX"
    ];

    const [activeTab, setActiveTab] = useState("NSEFUT");
    const [searchTerm, setSearchTerm] = useState("");
    const [symbols, setSymbols] = useState([]); // array of trade objects

    useEffect(() => {
      const handleConnect = () => {
        console.log("Connected to Socket.IO:", socket.id);
        // On initial connection (or reconnection), subscribe to the default tab.
        socket.emit('changeTab', 'NSEFUT');
      };

      const handleConnectError = (err) => {
        console.error("Socket.IO connection error:", err.message);
      };

      const handleMarketData = (trade) => {
        setSymbols(prev => {
          const exists = prev.find(s => s.symbol === trade.symbol);
          if (exists) {
            return prev.map(s => s.symbol === trade.symbol ? { ...s, ...trade } : s);
          }
          return [...prev, trade];
        });
      };

      const handleOrderUpdate = (payload) => {
        console.log("order update", payload);
      };

      socket.on("connect", handleConnect);
      socket.on("connect_error", handleConnectError);
      socket.on("marketData", handleMarketData);
      socket.on("orderUpdate", handleOrderUpdate);

      return () => {
        socket.off("connect", handleConnect);
        socket.off("connect_error", handleConnectError);
        socket.off("marketData", handleMarketData);
        socket.off("orderUpdate", handleOrderUpdate);
      };
    }, []); // Empty dependency array ensures this runs only once.

    const handleTabChange = (tab) => {
      if (tab !== activeTab) {
        setSymbols([]); // Clear previous data
        setActiveTab(tab);
        socket.emit('changeTab', tab); // Directly emit the event on change
      }
    };

    // local search filter (client side)
    const filtered = symbols.filter(s =>
      s.symbol?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <div className="w-full min-h-screen bg-gray-900 text-white p-6">
        <h1 className="text-2xl font-bold mb-6">Market Watch</h1>

        {/* Tabs */}
        <div className="flex items-center gap-6 border-b border-gray-700 pb-3 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab}
              className={`text-lg font-medium ${activeTab === tab ? "text-blue-400 border-b-2 border-blue-400 pb-2" : "text-gray-300"}`}
              onClick={() => handleTabChange(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="mt-6 bg-[#1b2a38] px-4 py-3 rounded-lg flex items-center w-full max-w-4xl shadow">
          <FaSearch className="text-gray-400 mr-3" />
          <input
            type="text"
            placeholder="Search & Add New Symbols"
            className="bg-transparent w-full outline-none placeholder-gray-400 text-white"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Header */}
        <div className="mt-6 bg-[#1b2a38] px-5 py-3 rounded-lg shadow flex gap-6 text-gray-200 font-medium text-lg">
          <div className="w-32">Script</div>
          <div className="w-20">Bid</div>
          <div className="w-20">Ask</div>
          <div className="w-20">Ltp</div>
          <div className="w-20">Ch</div>
          <div className="w-20">Chp</div>
          <div className="w-20">High</div>
          <div className="w-20">Low</div>
          <div className="w-20">Open</div>
          <div className="w-20">Close</div>
          <div className="w-20">Time</div>
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <p className="mt-4 text-gray-300 ml-2">Waiting for live market data...</p>
        ) : (
          <div className="mt-2 space-y-1">
            {filtered.map((sym) => (
              <div key={sym.symbol} className="flex gap-6 px-5 py-3 bg-[#1b2a38] rounded-lg items-center">
                <div className="w-32">{sym.symbol}</div>
                <div className="w-20">{sym.bid ?? '-'}</div>
                <div className="w-20">{sym.ask ?? '-'}</div>
                <div className="w-20">{sym.ltp ?? '-'}</div>
                <div className="w-20">{sym.ch ?? '-'}</div>
                <div className="w-20">{sym.chp ?? '-'}</div>
                <div className="w-20">{sym.high ?? '-'}</div>
                <div className="w-20">{sym.low ?? '-'}</div>
                <div className="w-20">{sym.open ?? '-'}</div>
                <div className="w-20">{sym.close ?? '-'}</div>
                <div className="w-20">{sym.time ?? '-'}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  export default MarketWatch;
