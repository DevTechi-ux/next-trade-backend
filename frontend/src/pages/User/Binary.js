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
  import api from "../../lib/api";

  ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

  export default function Binary() {
    const [amount, setAmount] = useState(830);
    const [duration, setDuration] = useState("15 sec");
    const [enableOrders, setEnableOrders] = useState(false);
    const [walletBalance, setWalletBalance] = useState(null);

    useEffect(() => {
      const fetchWalletBalance = async () => {
        try {
          const { data } = await api.get('/users/profile');
          if (data && data.wallet) {
            setWalletBalance(data.wallet.balance);
          }
        } catch (error) {
          console.error("Failed to fetch wallet balance:", error);
          setWalletBalance(0); // Fallback to 0 on error
        }
      };

      fetchWalletBalance();
    }, []);

    const symbols = [
      { value: "RELIANCE", name: "Reliance Industries", price: 2057.36 },
      { value: "TCS", name: "TCS", price: 3845.2 },
      { value: "INFY", name: "Infosys", price: 1502.4 },
    ];
    const [selectedSymbol, setSelectedSymbol] = useState(symbols[0]);

    const samplePrices = [
      2058.2, 2056.8, 2057.9, 2055.6, 2058.3, 2056.1, 2059.5, 2057.0, 2058.8,
      2060.7, 2058.3, 2056.9, 2057.2, 2059.9, 2057.4, 2056.7, 2057.1, 2057.6,
      2057.0, 2057.36,
    ];

    const chartData = {
      labels: samplePrices.map((_, i) => i),
      datasets: [
        {
          label: `${selectedSymbol.value} Price`,
          data: samplePrices,
          fill: false,
          borderColor: "#00ff99",
          borderWidth: 2,
          pointRadius: 3,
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
                {selectedSymbol.value}
              </div>
              <div style={{ minWidth: 180 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{selectedSymbol.name}</div>
                <div style={{ fontSize: 12, color: "#9aa0a6" }}>
                  ₹{selectedSymbol.price.toLocaleString("en-IN")}
                </div>
              </div>
              <select
                value={selectedSymbol.value}
                onChange={(e) => setSelectedSymbol(symbols.find((s) => s.value === e.target.value))}
                style={{
                  background: "#1f1f2a",
                  color: "#fff",
                  border: "1px solid #30304a",
                  borderRadius: 8,
                  padding: "6px 10px",
                }}
              >
                {symbols.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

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
            <button style={{ ...btnBase, padding: "18px 12px", borderRadius: 12 }}>↗ Up</button>
            <button style={{ ...btnBase, padding: "18px 12px", borderRadius: 12 }}>↘ Down</button>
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