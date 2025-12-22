import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
} from "chart.js";
import { io } from "socket.io-client";
import api from "../../lib/api";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

const socket = io("http://localhost:5000");

export default function Binary() {
  const [amount, setAmount] = useState(830);
  const [duration, setDuration] = useState("15 sec");
  const [enableOrders, setEnableOrders] = useState(false);
  const [walletBalance, setWalletBalance] = useState(null);
  const [symbols, setSymbols] = useState([]);
  const [selectedSymbol, setSelectedSymbol] = useState(null);
  const [prices, setPrices] = useState([]);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [walletRes, instrumentsRes] = await Promise.all([
          api.get('/users/profile'),
          api.get('/instruments/NSE')
        ]);

        if (walletRes.data && walletRes.data.wallet) {
          setWalletBalance(walletRes.data.wallet.balance);
        }

        setSymbols(instrumentsRes.data);
        if (instrumentsRes.data.length > 0) {
          setSelectedSymbol(instrumentsRes.data[0]);
        }
      } catch (error) {
        console.error("Failed to fetch initial data:", error);
        setWalletBalance(0); // Fallback
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (!selectedSymbol) return;

    // Reset prices when symbol changes
    setPrices([]);

    socket.emit("subscribe", [selectedSymbol.instrument_token]);

    const handleMarketData = (ticks) => {
      const tick = ticks.find(t => t.instrument_token === selectedSymbol.instrument_token);
      if (tick) {
        setPrices(prevPrices => {
          const newPrices = [...prevPrices, tick.last_price];
          // Keep the chart to a fixed number of data points
          return newPrices.slice(Math.max(newPrices.length - 50, 0));
        });
        setSelectedSymbol(prev => ({...prev, last_price: tick.last_price}));
      }
    };

    socket.on("marketData", handleMarketData);

    return () => {
      socket.emit("unsubscribe", [selectedSymbol.instrument_token]);
      socket.off("marketData", handleMarketData);
    };
  }, [selectedSymbol]);

  const handlePlaceOrder = async (direction) => {
    if (!selectedSymbol) {
      alert("Please select an instrument.");
      return;
    }
    setIsPlacingOrder(true);
    try {
      const orderDetails = {
        instrumentToken: selectedSymbol.instrument_token,
        amount,
        direction,
        duration,
      };
      const { data } = await api.post('/orders/binary', orderDetails);
      alert(`Order placed successfully! Order ID: ${data.id}`);
      // Refresh wallet balance
      const { data: profileData } = await api.get('/users/profile');
      if (profileData && profileData.wallet) {
        setWalletBalance(profileData.wallet.balance);
      }
    } catch (error) {
      const message = error.response?.data?.message || "Failed to place order.";
      alert(`Error: ${message}`);
    } finally {
      setIsPlacingOrder(false);
    }
  };

  const chartData = {
    labels: prices.map((_, i) => i),
    datasets: [
      {
        label: `${selectedSymbol?.tradingsymbol} Price`,
        data: prices,
        fill: false,
        borderColor: "#00ff99",
        borderWidth: 2,
        pointRadius: 0, // Hide points for a cleaner look
        tension: 0.3,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      x: { display: false },
      y: {
        grid: { color: "rgba(255,255,255,0.05)" },
        ticks: { color: "#bbb" },
      },
    },
  };

  const sidebarStyle = {
    width: 320,
    minWidth: 280,
    background: "#1f1f2a",
    color: "#fff",
    borderLeft: "1px solid rgba(255,255,255,0.04)",
    padding: 18,
    display: "flex",
    flexDirection: "column",
    gap: 14,
  };

  const btnBase = {
    padding: "12px 14px",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    background: "#2b2b33",
    color: "#fff",
    fontWeight: 600,
  };

  const btnPrimary = { ...btnBase, background: "#3b3be0" };

  const smallBtn = { ...btnBase, padding: "8px 10px", fontSize: 14 };

  const amountBtns = [
    { label: "830", value: 830 },
    { label: "2K", value: 2000 },
    { label: "4K", value: 4000 },
    { label: "8K", value: 8000 },
  ];

  const durationOptions = ["5 sec", "10 sec", "15 sec", "30 sec", "1 min", "2 min"];

  return (
    <div style={{ display: "flex", height: "100vh", background: "#000" }}>
      {/* Chart area */}
      <div style={{ flex: 1, padding: 18 }}>
        <div
          style={{
            height: "100%",
            background: "#000",
            borderRadius: 6,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.02)",
            position: "relative",
          }}
        >
          {/* header with symbol selector */}
          {selectedSymbol && (
          <div
            style={{
              position: "absolute",
              zIndex: 2,
              left: 14,
              top: 12,
              color: "#ddd",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                background: "#30304a",
                padding: "6px 8px",
                borderRadius: 6,
                fontWeight: 700,
              }}
            >
              {selectedSymbol.tradingsymbol}
            </div>
            <div style={{ minWidth: 180 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{selectedSymbol.name}</div>
              <div style={{ fontSize: 12, color: "#9aa0a6" }}>
                ₹{parseFloat(selectedSymbol.last_price).toLocaleString("en-IN")}
              </div>
            </div>
            <select
              value={selectedSymbol.tradingsymbol}
              onChange={(e) =>
                setSelectedSymbol(
                  symbols.find((s) => s.tradingsymbol === e.target.value)
                )
              }
              style={{
                background: "#1f1f2a",
                color: "#fff",
                border: "1px solid #30304a",
                borderRadius: 8,
                padding: "6px 10px",
              }}
            >
              {symbols.map((s) => (
                <option key={s.instrument_token} value={s.tradingsymbol}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          )}

          {/* Chart */}
          <div style={{ position: "absolute", inset: 0, padding: 24 }}>
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Right sidebar */}
      <aside style={sidebarStyle}>
        {/* balance card */}
        <div style={{ background: "#2a2936", padding: 12, borderRadius: 10 }}>
          <div style={{ fontSize: 20, fontWeight: 800 }}>
            {walletBalance !== null ? `₹${Number(walletBalance).toLocaleString('en-IN')}` : 'Loading...'}
          </div>
          <div style={{ color: "#9aa0a6", marginTop: 4, fontSize: 13 }}>Balance</div>
        </div>

        {/* Amount */}
        <div style={{ marginTop: 6 }}>
          <div style={{ color: "#9aa0a6", fontSize: 13 }}>Amount (INR)</div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>₹{amount}</div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 10 }}>
            {amountBtns.map((b) => (
              <button
                key={b.label}
                style={{
                  ...smallBtn,
                  background: amount === b.value ? "#5b6cff" : "#2b2b33",
                }}
                onClick={() => setAmount(b.value)}
              >
                ₹{b.label}
              </button>
            ))}
          </div>
        </div>

        {/* Duration */}
        <div>
          <div style={{ color: "#9aa0a6", fontSize: 13 }}>Duration</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8, marginTop: 8 }}>
            {durationOptions.map((d) => (
              <button
                key={d}
                style={{
                  ...smallBtn,
                  background: duration === d ? "#5b6cff" : "#2b2b33",
                }}
                onClick={() => setDuration(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Enable Orders */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 12,
            background: "#26262e",
            borderRadius: 10,
          }}
        >
          <div style={{ fontWeight: 600 }}>Enable Orders</div>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={enableOrders}
              onChange={(e) => setEnableOrders(e.target.checked)}
              style={{ width: 36, height: 20 }}
            />
          </label>
        </div>

        {/* Up / Down */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <button 
              style={{ ...btnBase, padding: "18px 12px", borderRadius: 12, background: 'green' }}
              onClick={() => handlePlaceOrder('UP')}
              disabled={!enableOrders || isPlacingOrder}
            >
              {isPlacingOrder ? 'Placing...' : '↗ Up'}
            </button>
            <button 
              style={{ ...btnBase, padding: "18px 12px", borderRadius: 12, background: 'red' }}
              onClick={() => handlePlaceOrder('DOWN')}
              disabled={!enableOrders || isPlacingOrder}
            >
              {isPlacingOrder ? 'Placing...' : '↘ Down'}
            </button>
        </div>
        {/* profit / payout box */}
        <div style={{ marginTop: "auto", textAlign: "center", color: "#bfc6cc", padding: 12 }}>
          <div style={{ fontSize: 14 }}>Potential Profit</div>
          <div style={{ marginTop: 6, color: "#8894a1" }}>Payout</div>
        </div>
      </aside>
    </div>
  );
}
