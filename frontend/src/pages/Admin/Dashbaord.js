import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import UserDetails from '../../components/Admin/UserDetails';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [includeBrokerClients, setIncludeBrokerClients] = useState(false);


  // Mock data - replace with actual API calls
  const balanceInfo = {
    ledgerBalance: 0,
    m2m: 0,
  };

  const depositWithdrawalData = {
    netDepositsWithdrawals: 0,
    sumOfDeposit: 0,
    sumOfWithdrawal: 0,
    avgDeposit: 0,
    avgWithdrawal: 0,
  };

  const clientMetrics = {
    newClients: 0,
    clientsAddedFunds: 0,
    registeredAndAddedFunds: '0.00%',
  };

  const profitLossData = {
    avgClientProfit: 0,
    avgClientLoss: 0,
    profitableClients: 0,
    losingClients: 0,
  };

  const positionalData = {
    buyPositions: 0,
    sellPositions: 0,
    buySellRatio: 0,
  };

  const handleFetchData = (section) => {
    // TODO: Implement data fetching logic for each section
    console.log(`Fetching data for ${section}`);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Main Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div className="text-2xl font-bold">USER: {user?.name || 'Admin'} / {user?.id}</div>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="flex items-center gap-2">
            <input
              type="date"
              className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
            <span>to</span>
            <input
              type="date"
              className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={includeBrokerClients}
              onChange={(e) => setIncludeBrokerClients(e.target.checked)}
              className="rounded border-gray-600"
            />
            Include Broker Clients
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Balance Info Card */}
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Balance Info</h2>
            <button
              onClick={() => handleFetchData('balance')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
            >
              Fetch Data
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-400 text-sm">Ledger Balance</p>
              <p className="text-2xl font-bold">{balanceInfo.ledgerBalance.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">M2M</p>
              <p className="text-2xl font-bold">{balanceInfo.m2m.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Deposits & Withdrawals Card */}
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Total Deposits & Withdrawals</h2>
            <button
              onClick={() => handleFetchData('deposits')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
            >
              Fetch Data
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-400 text-sm">Net Deposits Withdrawals</p>
              <p className="text-2xl font-bold">{depositWithdrawalData.netDepositsWithdrawals.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Sum of Deposit</p>
              <p className="text-2xl font-bold">{depositWithdrawalData.sumOfDeposit.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Sum of Withdrawal</p>
              <p className="text-2xl font-bold">{depositWithdrawalData.sumOfWithdrawal.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Avg Deposit</p>
              <p className="text-2xl font-bold">{depositWithdrawalData.avgDeposit}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Avg Withdrawal</p>
              <p className="text-2xl font-bold">{depositWithdrawalData.avgWithdrawal}</p>
            </div>
          </div>
        </div>

        {/* Client Registration Metrics Card */}
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Clients Registration Metrics</h2>
            <button
              onClick={() => handleFetchData('clients')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
            >
              Fetch Data
            </button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-gray-400 text-sm">New Clients Registered</p>
              <p className="text-2xl font-bold">{clientMetrics.newClients}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Clients Who Added Funds</p>
              <p className="text-2xl font-bold">{clientMetrics.clientsAddedFunds}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Registered & Added Funds</p>
              <p className="text-2xl font-bold">{clientMetrics.registeredAndAddedFunds}</p>
            </div>
          </div>
        </div>

        {/* Profit & Loss Card */}
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Clients Profit & Loss</h2>
            <button
              onClick={() => handleFetchData('profitLoss')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
            >
              Fetch Data
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-400 text-sm">Avg Client Profit</p>
              <p className="text-2xl font-bold">{profitLossData.avgClientProfit.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Avg Client Loss</p>
              <p className="text-2xl font-bold">{profitLossData.avgClientLoss.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Profitable Clients</p>
              <p className="text-2xl font-bold">{profitLossData.profitableClients}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Losing Clients</p>
              <p className="text-2xl font-bold">{profitLossData.losingClients}</p>
            </div>
          </div>
        </div>

        {/* Positional Details Card */}
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Positional Details</h2>
            <button
              onClick={() => handleFetchData('positions')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
            >
              Fetch Data
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-400 text-sm">Buy Positions</p>
              <p className="text-2xl font-bold">{positionalData.buyPositions}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Sell Positions</p>
              <p className="text-2xl font-bold">{positionalData.sellPositions}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Buy/Sell Position Ratio</p>
              <p className="text-2xl font-bold">{positionalData.buySellRatio}</p>
            </div>
          </div>
        </div>
          </div>
        </div>
        
        {/* Right Sidebar - User Details */}
        <div className="w-full md:w-80 flex-shrink-0">
          <UserDetails />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
