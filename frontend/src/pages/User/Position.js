import React, { useState } from "react";

export default function PositionsPage() {
  const [activeTab, setActiveTab] = useState("position");

  return (
    <div style={styles.page}>
      {/* TOP TABS */}
      <div style={styles.tabsContainer}>
        <div
          style={{
            ...styles.tab,
            color: activeTab === "closed" ? "#fff" : "#868E96",
          }}
          onClick={() => setActiveTab("closed")}
        >
          Closed
        </div>

        <div
          style={{
            ...styles.tab,
            color: activeTab === "position" ? "#fff" : "#868E96",
          }}
          onClick={() => setActiveTab("position")}
        >
          <div>Position</div>
          {activeTab === "position" && <div style={styles.activeLine}></div>}
        </div>

        <div
          style={{
            ...styles.tab,
            color: activeTab === "active" ? "#fff" : "#868E96",
          }}
          onClick={() => setActiveTab("active")}
        >
          Active
        </div>
      </div>

      {/* TOTAL PNL BAR */}
      <div style={styles.pnlBar}>
        <div style={{ color: "#A5B3C2", fontSize: 14 }}>Total P&L</div>
        <div style={{ marginTop: 4, color: "#2ecc71", fontSize: 20, fontWeight: "600" }}>
          0.00
        </div>
      </div>

      {/* EMPTY STATE */}
      <div style={styles.emptyState}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/4076/4076503.png"
          alt="empty"
          style={{ width: 150, opacity: 0.8 }}
        />

        <div style={styles.noPositionText}>No Positions</div>
        <div style={styles.subText}>Place an order from watchlist</div>
      </div>
    </div>
  );
}

/* ----------- CSS-IN-JS STYLES ----------- */
const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#071521",
    color: "#fff",
  },

  tabsContainer: {
    display: "flex",
    justifyContent: "space-around",
    padding: "25px 0",
    fontSize: 18,
    fontWeight: "500",
  },

  tab: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    cursor: "pointer",
    position: "relative",
  },

  activeLine: {
    width: 80,
    height: 3,
    backgroundColor: "#2D9CDB",
    marginTop: 6,
  },

  pnlBar: {
    width: "95%",
    margin: "0 auto",
    backgroundColor: "#1d2b36",
    padding: "16px",
    borderRadius: 6,
    textAlign: "center",
  },

  emptyState: {
    marginTop: 70,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  noPositionText: {
    marginTop: 20,
    fontSize: 22,
    fontWeight: "600",
  },

  subText: {
    marginTop: 6,
    fontSize: 14,
    color: "#A5B3C2",
  },
};
