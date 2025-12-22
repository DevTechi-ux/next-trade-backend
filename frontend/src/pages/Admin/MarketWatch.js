import React, { useEffect, useState, useCallback } from "react";
import { FaSearch } from "react-icons/fa";
import { io } from "socket.io-client";
import { debounce } from "lodash";
import api from "../../lib/api";

const socket = io("http://localhost:5000", {
    transports: ["websocket"],
});

const MarketWatch = () => {
    const tabs = [
        "NSEFUT", "NSEOPT", "MCXFUT", "MCXOPT",
        "NSE-EQ", "BSE-FUT", "BSE-OPT",
        "CRYPTO", "FOREX", "COMEX", "GLOBALINDEX"
    ];

    const [activeTab, setActiveTab] = useState("NSEFUT");
    const [searchTerm, setSearchTerm] = useState("");
    const [symbols, setSymbols] = useState([]);
    const [searchResults, setSearchResults] = useState([]);
        const [isSearchOpen, setIsSearchOpen] = useState(false);
        const [isConnected, setIsConnected] = useState(socket.connected);
        const [page, setPage] = useState(1);
        const [pageSize] = useState(10);
        const [total, setTotal] = useState(0);

        const loadTabInstruments = useCallback(async (tab, nextPage = 1) => {
            try {
                const { data } = await api.get(`/instruments/marketwatch/${tab}?page=${nextPage}&pageSize=${pageSize}`);

                const normalized = (data?.items || [])
                    .map((i) => {
                        const instrumentToken = Number(i.instrument_token);
                        if (!Number.isFinite(instrumentToken)) {
                            return null;
                        }

                        return {
                            ...i,
                            instrument_token: instrumentToken,
                            symbol: i.tradingsymbol,
                        };
                    })
                    .filter(Boolean);

                setSymbols(normalized);
                socket.emit('setSubscriptions', normalized.map(i => i.instrument_token));
                setPage(data?.page ?? nextPage);
                setTotal(data?.total ?? 0);
            } catch (error) {
                console.error('Failed to load marketwatch instruments:', error);
                setSymbols([]);
                socket.emit('setSubscriptions', []);
                setPage(nextPage);
                setTotal(0);
            }
        }, [pageSize]);
    
        useEffect(() => {
            function onConnect() {
                setIsConnected(true);
                console.log("Connected to Socket.IO:", socket.id);
                socket.emit('changeTab', 'NSEFUT');
                loadTabInstruments('NSEFUT');
            }
    
            function onDisconnect() {
                setIsConnected(false);
                console.log("Disconnected from Socket.IO");
            }
            
            function onConnectError(err) {
                console.error("Socket.IO connection error:", err.message);
            }
    
            const handleMarketData = (ticks) => {
                setSymbols(prev => {
                    const newSymbols = [...prev];
                    ticks.forEach(tick => {
                        const index = newSymbols.findIndex(s => s.instrument_token === tick.instrument_token);
                        if (index > -1) {
                            newSymbols[index] = { ...newSymbols[index], ...tick };
                        }
                    });
                    return newSymbols;
                });
            };
    
            const handleOrderUpdate = (payload) => {
                console.log("order update", payload);
            };
    
            socket.on('connect', onConnect);
            socket.on('disconnect', onDisconnect);
            socket.on("connect_error", onConnectError);
            socket.on("marketData", handleMarketData);
            socket.on("orderUpdate", handleOrderUpdate);

            if (socket.connected) {
                onConnect();
            }
    
            return () => {
                socket.off('connect', onConnect);
                socket.off('disconnect', onDisconnect);
                socket.off("connect_error", onConnectError);
                socket.off("marketData", handleMarketData);
                socket.off("orderUpdate", handleOrderUpdate);
            };
        }, [loadTabInstruments]);

    const handleTabChange = (tab) => {
        if (tab !== activeTab) {
            setActiveTab(tab);
            setPage(1);
            socket.emit('changeTab', tab);
            loadTabInstruments(tab, 1);
        }
    };

    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    const handlePrevPage = () => {
        const nextPage = Math.max(1, page - 1);
        if (nextPage !== page) {
            loadTabInstruments(activeTab, nextPage);
        }
    };

    const handleNextPage = () => {
        const nextPage = Math.min(totalPages, page + 1);
        if (nextPage !== page) {
            loadTabInstruments(activeTab, nextPage);
        }
    };

    const searchInstruments = async (query) => {
        if (!query) {
            setSearchResults([]);
            setIsSearchOpen(false);
            return;
        }
        try {
            const response = await api.get(`/instruments/search/${query}`);
            setSearchResults(response.data);
            setIsSearchOpen(true);
        } catch (error) {
            console.error('Failed to search for instruments:', error);
        }
    };

    const debouncedSearch = useCallback(debounce(searchInstruments, 300), []);

    const handleSearchChange = (e) => {
        const query = e.target.value;
        setSearchTerm(query);
        debouncedSearch(query);
    };

    const addSymbol = (instrument) => {
        const instrumentToken = Number(instrument.instrument_token);
        if (!Number.isFinite(instrumentToken)) {
            console.error('Invalid instrument token:', instrument.instrument_token);
            return;
        }

        const normalizedInstrument = {
            ...instrument,
            instrument_token: instrumentToken,
            symbol: instrument.symbol ?? instrument.tradingsymbol,
        };

        const existing = symbols.find(s => Number(s.instrument_token) === instrumentToken);
        if (!existing) {
            setSymbols(prev => [...prev, normalizedInstrument]);
            socket.emit('subscribe', [instrumentToken]);
        }
        setSearchTerm("");
        setSearchResults([]);
        setIsSearchOpen(false);
    };

    const [sortConfig, setSortConfig] = useState({ key: 'symbol', direction: 'ascending' });

    const sortedSymbols = React.useMemo(() => {
        let sortableSymbols = [...symbols];
        if (sortConfig !== null) {
            sortableSymbols.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableSymbols;
    }, [symbols, sortConfig]);

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const filtered = sortedSymbols;

    return (
        <div className="w-full min-h-screen bg-gray-900 text-white p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Market Watch</h1>
                <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <span className="text-sm">{isConnected ? 'Connected' : 'Disconnected'}</span>
                </div>
            </div>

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

            <div className="relative mt-6 w-full max-w-4xl">
                <div className="bg-[#1b2a38] px-4 py-3 rounded-lg flex items-center shadow">
                    <FaSearch className="text-gray-400 mr-3" />
                    <input
                        type="text"
                        placeholder="Search & Add New Symbols"
                        className="bg-transparent w-full outline-none placeholder-gray-400 text-white"
                        value={searchTerm}
                        onChange={handleSearchChange}
                        onFocus={() => setIsSearchOpen(true)}
                    />
                </div>
                {isSearchOpen && searchResults.length > 0 && (
                    <div className="absolute z-10 mt-1 w-full bg-[#1b2a38] rounded-lg shadow-lg max-h-60 overflow-y-auto">
                        {searchResults.map(item => (
                            <div
                                key={item.instrument_token}
                                className="px-4 py-2 hover:bg-gray-700 cursor-pointer"
                                onClick={() => addSymbol(item)}
                            >
                                <p className="font-bold">{item.tradingsymbol}</p>
                                <p className="text-sm text-gray-400">{item.name}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="mt-6 flex items-center justify-between text-sm text-gray-300">
                <div>
                    Page {page} / {totalPages}
                </div>
                <div className="flex gap-2">
                    <button
                        className="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 disabled:opacity-50"
                        onClick={handlePrevPage}
                        disabled={page <= 1}
                    >
                        Prev
                    </button>
                    <button
                        className="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 disabled:opacity-50"
                        onClick={handleNextPage}
                        disabled={page >= totalPages}
                    >
                        Next
                    </button>
                </div>
            </div>

            <div className="mt-3 overflow-x-auto rounded-lg border border-gray-700 ">
                <table className="min-w-[1100px] w-full text-sm">
                    <thead className="sticky top-0 z-10 bg-gray-800">
                        <tr className="text-gray-300">
                            <th className="px-4 py-3 text-left font-semibold cursor-pointer" onClick={() => requestSort('symbol')}>Script</th>
                            <th className="px-4 py-3 text-left font-semibold cursor-pointer" onClick={() => requestSort('bid')}>Bid</th>
                            <th className="px-4 py-3 text-left font-semibold cursor-pointer" onClick={() => requestSort('ask')}>Ask</th>
                            <th className="px-4 py-3 text-left font-semibold cursor-pointer" onClick={() => requestSort('ltp')}>LTP</th>
                            <th className="px-4 py-3 text-left font-semibold cursor-pointer" onClick={() => requestSort('ch')}>Change</th>
                            <th className="px-4 py-3 text-left font-semibold cursor-pointer" onClick={() => requestSort('chp')}>Change%</th>
                            <th className="px-4 py-3 text-left font-semibold cursor-pointer" onClick={() => requestSort('high')}>High</th>
                            <th className="px-4 py-3 text-left font-semibold cursor-pointer" onClick={() => requestSort('low')}>Low</th>
                            <th className="px-4 py-3 text-left font-semibold cursor-pointer" onClick={() => requestSort('open')}>Open</th>
                            <th className="px-4 py-3 text-left font-semibold cursor-pointer" onClick={() => requestSort('close')}>Close</th>
                            <th className="px-4 py-3 text-left font-semibold cursor-pointer" onClick={() => requestSort('time')}>Time</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-700">
                        {filtered.length === 0 ? (
                            <tr>
                                <td className="px-4 py-8 text-gray-300" colSpan={11}>
                                    Waiting for live market data or add symbols to watch...
                                </td>
                            </tr>
                        ) : (
                            filtered.map((sym) => {
                                const label = sym.symbol ?? sym.tradingsymbol ?? '-';
                                const badge = (label && label !== '-') ? String(label).trim().charAt(0).toUpperCase() : '?';
                                const expiryText = sym.expiry
                                    ? new Date(sym.expiry).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase()
                                    : null;

                                return (
                                    <tr key={sym.instrument_token} className="hover:bg-[#132735]">
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3 min-w-[220px]">
                                                <div className="h-8 w-8 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold">
                                                    {badge}
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="font-semibold text-white truncate">{label}</div>
                                                    {expiryText ? (
                                                        <div className="text-xs text-gray-400">{expiryText}</div>
                                                    ) : null}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap text-emerald-400">{sym.bid ?? '-'}</td>
                                        <td className="px-4 py-3 whitespace-nowrap text-red-400">{sym.ask ?? '-'}</td>
                                        <td className="px-4 py-3 whitespace-nowrap text-white font-semibold">{sym.ltp ?? '-'}</td>
                                        <td className={`px-4 py-3 whitespace-nowrap ${Number(sym.ch) < 0 ? 'text-red-400' : 'text-emerald-400'}`}>{sym.ch ?? '-'}</td>
                                        <td className={`px-4 py-3 whitespace-nowrap ${Number(sym.chp) < 0 ? 'text-red-400' : 'text-emerald-400'}`}>{sym.chp ?? '-'}%</td>
                                        <td className="px-4 py-3 whitespace-nowrap text-white">{sym.high ?? '-'}</td>
                                        <td className="px-4 py-3 whitespace-nowrap text-white">{sym.low ?? '-'}</td>
                                        <td className="px-4 py-3 whitespace-nowrap text-white">{sym.open ?? '-'}</td>
                                        <td className="px-4 py-3 whitespace-nowrap text-white">{sym.close ?? '-'}</td>
                                        <td className="px-4 py-3 whitespace-nowrap text-gray-300">{sym.time ?? '-'}</td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MarketWatch;
