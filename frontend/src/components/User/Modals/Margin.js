"use client";
import { FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";

export default function MarginPage() {
  return (
    <div className="w-full min-h-screen p-6 bg-[#0d1b2a] text-white">

      {/* Back Button + Title */}
      <div className="flex items-center mb-6">
        <Link to="/user/account" className="text-gray-400 hover:text-white">
          <FiArrowLeft size={24} />
        </Link>
        <h1 className="text-2xl md:text-3xl font-bold ml-4">Margin</h1>
      </div>

      {/* -------------------- Client Information -------------------- */}
      <Section title="Client Information">
        <Item label="Userid" value="EGDEMO123" />
        <Item label="Username" value="EASY GROW DEMO" />
      </Section>

      {/* -------------------- NSE Index Settings -------------------- */}
      <Section title="NSE Index Settings">
        <Item label="Brokerage" value="0 Per Crore" />
        <Item label="Max Lots" value="50" />
        <Item label="Order Lots" value="50" />
        <Item label="Holding Margin" value="1000x" />
        <Item label="Intraday Margin" value="1000x" />
      </Section>

      {/* -------------------- NSE Index Options Settings -------------------- */}
      <Section title="NSE Index Options Settings">
        <Item label="Option Buying" value="Allowed" />
        <Item label="Option Selling" value="Allowed" />
        <Item label="Option Buying Brok" value="0 Per Crore" />
        <Item label="Option Selling Brok" value="0 Per Crore" />
        <Item label="Max Lots" value="50" />
        <Item label="Order Lots" value="50" />
        <Item label="Holding Margin" value="1000x" />
        <Item label="Intraday Margin" value="1000x" />
      </Section>

      {/* -------------------- NSE Futures Settings -------------------- */}
      <Section title="NSE Futures Settings">
        <Item label="Brokerage" value="0 Per Crore" />
        <Item label="Max Lots" value="50" />
        <Item label="Order Lots" value="50" />
        <Item label="Holding Margin" value="1000x" />
        <Item label="Intraday Margin" value="1000x" />
      </Section>

      {/* -------------------- NSE Futures Options Settings -------------------- */}
      <Section title="NSE Futures Options Settings">
        <Item label="Option Buying" value="Allowed" />
        <Item label="Option Selling" value="Allowed" />
        <Item label="Option Buying Brok" value="0 Per Crore" />
        <Item label="Option Selling Brok" value="0 Per Crore" />
        <Item label="Max Lots" value="50" />
        <Item label="Order Lots" value="50" />
        <Item label="Holding Margin" value="1000x" />
        <Item label="Intraday Margin" value="1000x" />
      </Section>

      {/* -------------------- NSE Equity Settings -------------------- */}
      <Section title="NSE Equity Settings">
        <Item label="Brokerage" value="0 Per Crore" />
        <Item label="Holding Margin" value="1000x" />
        <Item label="Intraday Margin" value="1000x" />
      </Section>

      {/* -------------------- MCX Settings -------------------- */}
      <Section title="MCX Settings">
        <Item label="Brokerage" value="0 Per Crore" />
        <Item label="Max Lots" value="50" />
        <Item label="Order Lots" value="10" />
        <Item label="Holding Margin" value="1000x" />
        <Item label="Intraday Margin" value="1000x" />
      </Section>

      {/* -------------------- MCX Options Settings -------------------- */}
      <Section title="MCX Options Settings">
        <Item label="Option Buying" value="Allowed" />
        <Item label="Option Selling" value="Allowed" />
        <Item label="Option Buying Brok" value="50 Per Lot" />
        <Item label="Option Selling Brok" value="0 Per Crore" />
        <Item label="Max Lots" value="50" />
        <Item label="Order Lots" value="50" />
        <Item label="Holding Margin" value="1000x" />
        <Item label="Intraday Margin" value="1000x" />
      </Section>

      {/* -------------------- BSE Index Settings -------------------- */}
      <Section title="BSE Index Settings">
        <Item label="Brokerage" value="0 Per Crore" />
        <Item label="Max Lots" value="50" />
        <Item label="Order Lots" value="50" />
        <Item label="Holding Margin" value="1000x" />
        <Item label="Intraday Margin" value="1000x" />
      </Section>

      {/* -------------------- BSE Index Options Settings -------------------- */}
      <Section title="BSE Index Options Settings">
        <Item label="Option Buying" value="Allowed" />
        <Item label="Option Selling" value="Allowed" />
        <Item label="Option Buying Brok" value="0 Per Crore" />
        <Item label="Option Selling Brok" value="0 Per Crore" />
        <Item label="Max Lots" value="50" />
        <Item label="Order Lots" value="50" />
        <Item label="Holding Margin" value="1000x" />
        <Item label="Intraday Margin" value="1000x" />
      </Section>

      {/* -------------------- Crypto Settings -------------------- */}
      <Section title="Crypto Settings">
        <Item label="Brokerage" value="50 Per Crore" />
        <Item label="Max Lots" value="50" />
        <Item label="Order Lots" value="50" />
        <Item label="Holding Margin" value="1000x" />
        <Item label="Intraday Margin" value="1000x" />
      </Section>

      {/* -------------------- Forex Settings -------------------- */}
      <Section title="Forex Settings">
        <Item label="Brokerage" value="50 Per Crore" />
        <Item label="Max Lots" value="50" />
        <Item label="Order Lots" value="50" />
        <Item label="Holding Margin" value="50x" />
        <Item label="Intraday Margin" value="50x" />
      </Section>

      {/* -------------------- Comex Settings -------------------- */}
      <Section title="Comex Settings">
        <Item label="Brokerage" value="50 Per Crore" />
        <Item label="Max Lots" value="50" />
        <Item label="Order Lots" value="50" />
        <Item label="Holding Margin" value="50x" />
        <Item label="Intraday Margin" value="50x" />
      </Section>

      {/* -------------------- Global Index Settings -------------------- */}
      <Section title="Global Index Settings">
        <Item label="Brokerage" value="50 Per Crore" />
        <Item label="Max Lots" value="50" />
        <Item label="Order Lots" value="50" />
        <Item label="Holding Margin" value="50x" />
        <Item label="Intraday Margin" value="50x" />
      </Section>

    </div>
  );
}

/* -------------------- Section Component -------------------- */
function Section({ title, children }) {
  return (
    <Card className="mb-6 bg-[#1b263b] border-none text-white">
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{children}</div>
      </CardContent>
    </Card>
  );
}

/* -------------------- Item Component -------------------- */
function Item({ label, value }) {
  return (
    <div className="p-4 bg-[#243447] rounded-xl flex flex-col border border-gray-700">
      <span className="text-gray-300 text-sm">{label}</span>
      <span className="text-lg font-semibold">{value}</span>
    </div>
  );
}
