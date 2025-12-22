
import React, { useState, useMemo, useEffect } from "react";
import { Search, Trash2, Plus } from "lucide-react";
import OrderPlacementModal from "../../components/User/Modals/OrderPlacementModal";
import api from "../../lib/api";

const tabs = [
  "WATCHLIST",
  "NSEFUT",
  "NSEOPT",
  "MCXFUT",
  "MCXOPT",
  "NSE-EQ",
  "BSE-FUT",
  "BSE-OPT",
];

const sampleData = {
  WATCHLIST: [
    {
      symbol: "BANKNIFTY",
      expiry: "30 DEC",
      qty: 0,
      ltp: "59400.00",
      change: "-656.20",
      changePercent: "-1.09%",
      open: "60056.20",
      high: "60120.40",
      low: "59250.80",
      volume: "1.2M",
      oi: "12.5K"
    },
    {
      symbol: "NIFTY",
      expiry: "30 DEC",
      qty: 0,
      ltp: "26036.30",
      change: "-300.10",
      changePercent: "-1.14%",
      open: "26336.40",
      high: "26380.20",
      low: "25980.50",
      volume: "2.5M",
      oi: "25.3K"
    },
    {
      symbol: "NIFTY 26400 PE",
      expiry: "30 DEC",
      qty: 0,
      ltp: "468.25",
      change: "+199.05",
      changePercent: "+69.59%",
      open: "269.20",
      high: "475.60",
      low: "260.80",
      volume: "150K",
      oi: "1.8K"
    },
    {
      symbol: "BTCUSD",
      expiry: "PERP",
      qty: 0,
      ltp: "91758.17",
      change: "+300.12",
      changePercent: "+0.33%",
      open: "91458.05",
      high: "92500.75",
      low: "91020.30",
      volume: "25.8K",
      oi: "1.2M"
    },
    {
      symbol: "ETHUSD",
      expiry: "PERP",
      qty: 0,
      ltp: "3133.58",
      change: "-9.39",
      changePercent: "-0.30%",
      open: "3142.97",
      high: "3175.20",
      low: "3105.40",
      volume: "150.5K",
      oi: "850K"
    },
  ],
  // Other tabs would have their own data
  NSEFUT: [
{
      symbol: "NIFTY 50",
      expiry: "25 DEC 2025",
      qty: 0,
      ltp: "19876.50",
      change: "-124.75",
      changePercent: "-0.62%",
      open: "20001.25",
      high: "20045.80",
      low: "19820.30",
      volume: "1.8M",
      oi: "15.2K"
    },
    {
      symbol: "BANKNIFTY",
      expiry: "25 DEC 2025",
      qty: 0,
      ltp: "44250.75",
      change: "-325.40",
      changePercent: "-0.73%",
      open: "44576.15",
      high: "44620.90",
      low: "44010.45",
      volume: "2.1M",
      oi: "18.7K"
    },
    {
      symbol: "RELIANCE",
      expiry: "25 DEC 2025",
      qty: 0,
      ltp: "2756.80",
      change: "+12.40",
      changePercent: "+0.45%",
      open: "2744.40",
      high: "2765.20",
      low: "2732.60",
      volume: "3.5M",
      oi: "22.3K"
    }
  ],
  NSEOPT: [
    {
      symbol: "NIFTY 25DEC 20000 CE",
      expiry: "25 DEC 2025",
      qty: 0,
      ltp: "125.75",
      change: "+15.25",
      changePercent: "+13.8%",
      open: "110.50",
      high: "130.20",
      low: "108.75",
      volume: "250K",
      oi: "1.8K",
      strike: "20000",
      type: "CE"
    },
    {
      symbol: "BANKNIFTY 25DEC 44000 PE",
      expiry: "25 DEC 2025",
      qty: 0,
      ltp: "320.50",
      change: "+45.25",
      changePercent: "+16.4%",
      open: "275.25",
      high: "335.60",
      low: "270.80",
      volume: "180K",
      oi: "2.1K",
      strike: "44000",
      type: "PE"
    }
  ],
  MCXFUT: [
    {
      symbol: "CRUDEOIL",
      expiry: "20 DEC 2025",
      qty: 0,
      ltp: "6250.50",
      change: "-45.25",
      changePercent: "-0.72%",
      open: "6295.75",
      high: "6310.20",
      low: "6235.40",
      volume: "150K",
      oi: "8.5K"
    },
    {
      symbol: "GOLD",
      expiry: "05 JAN 2026",
      qty: 0,
      ltp: "62450.00",
      change: "+125.50",
      changePercent: "+0.20%",
      open: "62324.50",
      high: "62575.30",
      low: "62285.60",
      volume: "85K",
      oi: "12.3K"
    }
  ],
  MCXOPT: [
    {
      symbol: "SILVER 05JAN 75000 CE",
      expiry: "05 JAN 2026",
      qty: 0,
      ltp: "850.75",
      change: "+45.25",
      changePercent: "+5.62%",
      open: "805.50",
      high: "865.20",
      low: "798.30",
      volume: "25K",
      oi: "3.5K",
      strike: "75000",
      type: "CE"
    }
  ],
  "NSE-EQ": [
    {
      symbol: "RELIANCE",
      expiry: "-",
      qty: 0,
      ltp: "2756.80",
      change: "+12.40",
      changePercent: "+0.45%",
      open: "2744.40",
      high: "2765.20",
      low: "2732.60",
      volume: "3.5M",
      oi: "-"
    },
    {
      symbol: "TATASTEEL",
      expiry: "-",
      qty: 0,
      ltp: "145.25",
      change: "-2.35",
      changePercent: "-1.59%",
      open: "147.60",
      high: "148.20",
      low: "144.80",
      volume: "8.2M",
      oi: "-"
    }
  ],
  "BSE-FUT": [
    {
      symbol: "SENSEX",
      expiry: "25 DEC 2025",
      qty: 0,
      ltp: "72450.75",
      change: "-325.40",
      changePercent: "-0.45%",
      open: "72776.15",
      high: "72820.90",
      low: "72310.45",
      volume: "1.2M",
      oi: "8.7K"
    }
  ],
  "BSE-OPT": [
    {
      symbol: "SENSEX 25DEC 72000 PE",
      expiry: "25 DEC 2025",
      qty: 0,
      ltp: "450.25",
      change: "+65.30",
      changePercent: "+16.95%",
      open: "384.95",
      high: "465.20",
      low: "380.40",
      volume: "95K",
      oi: "1.5K",
      strike: "72000",
      type: "PE"
    }
  ],
};

const TableHeader = ({ columns, sortConfig, requestSort }) => {
  return (
    <thead className="bg-gray-800 text-gray-300">
      <tr>
        {columns.map((column) => (
          <th
            key={column.key}
            className="px-4 py-3 text-left text-sm font-medium uppercase tracking-wider cursor-pointer hover:bg-gray-700"
            onClick={() => requestSort(column.key)}
          >
            <div className="flex items-center">
              {column.label}
              {sortConfig.key === column.key && (
                <span className="ml-1">
                  {sortConfig.direction === 'asc' ? '↑' : '↓'}
                </span>
              )}
            </div>
          </th>
        ))}
      </tr>
    </thead>
  );
};

const TableRow = ({ item, columns, onRowClick }) => {
    return (
      <tr 
        className="border-b border-gray-700 hover:bg-gray-700 cursor-pointer transition-colors"
        onClick={() => onRowClick(item)}
      >
        {columns.map((column) => (
          <td key={column.key} className="px-4 py-3 whitespace-nowrap">
            {column.render ? column.render(item) : item[column.key]}
          </td>
        ))}
      </tr>
    );
  };

export default function MarketWatch() {
  const [activeTab, setActiveTab] = useState("WATCHLIST");
  const [visibleTabs, setVisibleTabs] = useState(tabs);
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: 'symbol', direction: 'asc' });
  const [selectedInstrument, setSelectedInstrument] = useState(null);
  const [marketData, setMarketData] = useState(sampleData);

  useEffect(() => {
    const fetchPreferences = async () => {
      try {
        const { data: preference } = await api.get('/users/script-preference');
        if (preference && preference.exchange && preference.symbols) {
          // Filter tabs
          const newVisibleTabs = tabs.filter(tab => tab === 'WATCHLIST' || tab.startsWith(preference.exchange));
          setVisibleTabs(newVisibleTabs);
          if (newVisibleTabs.length > 0 && !newVisibleTabs.includes(activeTab)) {
            setActiveTab(newVisibleTabs[0]);
          }

          // Filter data
          const filteredData = {};
          for (const tab of newVisibleTabs) {
            if (sampleData[tab]) {
              if (tab === 'WATCHLIST') {
                filteredData[tab] = sampleData[tab].filter(item => preference.symbols.includes(item.symbol));
              } else if (tab.startsWith(preference.exchange)) {
                filteredData[tab] = sampleData[tab].filter(item => preference.symbols.includes(item.symbol));
              } else {
                 filteredData[tab] = [];
              }
            }
          }
          setMarketData(filteredData);
        }
      } catch (error) {
        if (error.response && error.response.status !== 404) {
          console.error("Failed to fetch script preferences:", error);
        }
        // If no preference is found (404), we just use the full sampleData and default tabs
        setVisibleTabs(tabs);
        setMarketData(sampleData);
      }
    };

    fetchPreferences();
  }, []);

  const columns = [
    {
      key: 'symbol',
      label: 'Symbol',
      render: (item) => (
        <div>
          <div className="font-medium">{item.symbol}</div>
          <div className="text-xs text-gray-400">{item.expiry}</div>
        </div>
      ),
    },
    { key: 'ltp', label: 'LTP', render: (item) => <span className="font-bold">{item.ltp}</span> },
    { 
      key: 'change', 
      label: 'Change', 
      render: (item) => (
        <span className={item.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}>
          {item.change}
        </span>
      ) 
    },
    { 
      key: 'changePercent', 
      label: 'Change %', 
      render: (item) => (
        <span className={item.changePercent.startsWith('+') ? 'text-green-400' : 'text-red-400'}>
          {item.changePercent}
        </span>
      ) 
    },
    { key: 'open', label: 'Open' },
    { key: 'high', label: 'High' },
    { key: 'low', label: 'Low' },
    { key: 'volume', label: 'Volume' },
    { key: 'oi', label: 'OI' },
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <div className="flex space-x-2">
          <button className="p-1 text-blue-400 hover:text-blue-300">
            <Plus size={16} />
          </button>
          <button className="p-1 text-red-400 hover:text-red-300">
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedData = useMemo(() => {
    const dataForTab = marketData[activeTab] || [];
    const filtered = dataForTab.filter(item =>
      item.symbol.toLowerCase().includes(search.toLowerCase()) ||
      item.expiry.toLowerCase().includes(search.toLowerCase())
    );

    return [...filtered].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [activeTab, search, sortConfig, marketData]);

  return (
    <div className="w-full min-h-screen bg-gray-800 text-white p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">MarketWatch</h1>

      {/* Tabs */}
      <div className="overflow-x-auto mb-4">
        <div className="flex space-x-1 md:space-x-2 pb-2 min-w-max">
          {visibleTabs.map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`px-3 py-2 text-sm md:text-base rounded-t-lg ${
                activeTab === item
                  ? "bg-[#1b2a35] text-blue-400 border-b-2 border-blue-400"
                  : "text-gray-300 hover:bg-gray-800"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Search Section */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            className="w-full bg-[#1b2a35] text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search by symbol or expiry..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex space-x-2">
          <button 
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm whitespace-nowrap"
            onClick={() => {/* Add to watchlist logic */}}
          >
            <Plus size={16} />
            <span>Add to Watchlist</span>
          </button>
          <button 
            className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm whitespace-nowrap"
            onClick={() => setSearch('')}
          >
            <Trash2 size={16} />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Market Table */}
      <div className="bg-[#0f1e29] rounded-lg overflow-hidden border border-gray-700">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <TableHeader 
              columns={columns} 
              sortConfig={sortConfig} 
              requestSort={requestSort} 
            />
            <tbody className="divide-y divide-gray-700">
              {filteredAndSortedData.length > 0 ? (
                filteredAndSortedData.map((item, index) => (
                  <TableRow 
                    key={item.id} 
                    item={item} 
                    columns={columns}
                    onRowClick={setSelectedInstrument}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length} className="px-4 py-8 text-center text-gray-400">
                    No data available for {activeTab}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-4 py-3 flex items-center justify-between border-t border-gray-700 bg-[#1b2a35]">
          <div className="text-sm text-gray-400">
            Showing <span className="font-medium">1</span> to <span className="font-medium">{filteredAndSortedData.length}</span> of{' '}
            <span className="font-medium">{filteredAndSortedData.length}</span> results
          </div>
          <div className="flex space-x-2">
            <button className="px-3 py-1 rounded-md bg-gray-700 text-gray-300 hover:bg-gray-600 disabled:opacity-50" disabled>
              Previous
            </button>
            <button className="px-3 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-700">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="mt-4 text-sm text-gray-400 flex justify-between items-center">
        <div>Last updated: {new Date().toLocaleTimeString()}</div>
        <div className="flex items-center">
          <span className="w-2 h-2 rounded-full bg-green-500 mr-1"></span>
          <span>Connected</span>
        </div>
      </div>
    {selectedInstrument && (
        <OrderPlacementModal
          instrument={selectedInstrument}
          onClose={() => setSelectedInstrument(null)}
        />
      )}
    </div>
  );
}
