import React, { useState, useEffect } from "react";
import { FaChevronDown } from "react-icons/fa";
import UserDetails from "../../components/Admin/UserDetails";
import api from "../../lib/api";

const SIDEBAR_ITEMS = [
  "User Details",
  "Script Settings",
  "Ledger Update",
  "Copy Settings",
  "Multiple Settings",
  "Notifications",
  "Delete User",
];

export default function Updates() {
  const [active, setActive] = useState("User Details");
  const [selectedUser, setSelectedUser] = useState(null);

  const handleUserSelect = (user) => {
    setSelectedUser(user);
  };

  return (
    <div className="min-h-screen bg-gray-900
     text-white p-6">
      <div className="max-w-full mx-auto grid grid-cols-12 gap-6">

        {/* Sidebar */}
        <aside className="col-span-12 md:col-span-3 lg:col-span-2">
          <div className="bg-gray-800 rounded-xl p-4 shadow-inner sticky top-6">
            <nav className="space-y-2">
              {SIDEBAR_ITEMS.map((item) => (
                <button
                  key={item}
                  onClick={() => setActive(item)}
                  className={`block w-full text-left px-6 py-4 rounded-lg transition-colors ${active === item
                      ? "bg-gray-900 text-white font-semibold"
                      : "bg-transparent text-gray-200/90 hover:bg-gray-900"
                    }`}
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="col-span-12 md:col-span-9 lg:col-span-10">
          <div className="bg-gray-900 rounded-xl p-6 shadow-lg min-h-[640px]">
            <div className="grid grid-cols-12 gap-6">

              {/* Left large card */}
              <div className="col-span-12 lg:col-span-8">
                <div className="bg-gray-800 rounded-lg p-6 min-h-[520px]">
                  <h1 className="text-3xl font-extrabold mb-4">
                    {renderTitle(active)}
                  </h1>

                  <div className="space-y-6">
                    {active === "User Details" && <UserSettingsForm selectedUser={selectedUser} />}
                    {active === "Script Settings" && <QtySettingsForm selectedUser={selectedUser} />}
                    {active === "Ledger Update" && <LedgerUpdateForm selectedUser={selectedUser} />}
                    {active === "Copy Settings" && <CopySettingsForm selectedUser={selectedUser} />}
                    {active === "Multiple Settings" && <MultipleSettingsForm selectedUser={selectedUser} />}
                    {active === "Notifications" && <NotificationsForm selectedUser={selectedUser} />}
                    {active === "Delete User" && <DeleteUserForm selectedUser={selectedUser} />}
                  </div>
                </div>
              </div>
              <div className="w-full md:w-80 flex-shrink-0">
                <UserDetails onUserSelect={handleUserSelect} selectedUser={selectedUser} />
              </div>
            </div>

          </div>

        </main>

      </div>

    </div>
  );
}

/* -------------------- Helpers ---------------------- */

function renderTitle(active) {
  switch (active) {
    case "User Details": return "User Settings";
    case "Script Settings": return "Qty Settings";
    case "Ledger Update": return "Ledger Update";
    case "Copy Settings": return "Copy Settings";
    case "Multiple Settings": return "User Settings";
    case "Notifications": return "Notifications";
    case "Delete User": return "Delete User";
    default: return active;
  }
}
function Toggle({ on, onClick, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`w-[52px] h-8 rounded-full p-1 flex items-center transition-colors ${on ? "bg-[#6b7cff]" : "bg-[#13181b]"
        }`}
    >
      <div
        className={`w-6 h-6 rounded-full bg-gray-100 transform transition-transform ${on ? "translate-x-4" : "translate-x-0"
          }`}
      />
    </button>
  );
}

function Select({ placeholder }) {
  return (
    <div className="relative">
      <select className="w-full bg-gray-900 rounded-lg px-4 py-3 outline-none">
        <option value="">{placeholder || "Select an option"}</option>
        <option>Option 1</option>
        <option>Option 2</option>
      </select>
      <FaChevronDown className="absolute right-4 top-4 text-gray-300" />
    </div>
  );
}

/* ------------------ Forms -------------------- */

function UserSettingsForm({ selectedUser }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (selectedUser) {
      setName(selectedUser.name);
      setRole(selectedUser.role);
      setIsActive(selectedUser.isActive);
    }
  }, [selectedUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedUser) {
      alert("Please select a user first.");
      return;
    }
    try {
      const { data } = await api.put(`/admin/users/${selectedUser.id}`, {
        name,
        password,
        role,
        isActive,
      });
      alert("User updated successfully!");
    } catch (error) {
      console.error("Failed to update user", error);
      alert("Failed to update user.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="text-sm">Username</label>
      <input
        className="w-full rounded-lg px-4 py-3 bg-gray-900 outline-none"
        placeholder="Username"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={!selectedUser}
      />

      <label className="text-sm">Password</label>
      <input
        className="w-full rounded-lg px-4 py-3 bg-gray-900 outline-none"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={!selectedUser}
      />

      <label className="text-sm">Role</label>
      <select
        className="w-full rounded-lg px-4 py-3 bg-gray-900 outline-none"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        disabled={!selectedUser}
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>

      <div className="flex items-center justify-between m-6">
        <div className=" text-gray-">Activation</div>
        <Toggle on={isActive} onClick={() => setIsActive(!isActive)} disabled={!selectedUser} />
      </div>

      <div className="flex gap-3 mt-4">
        <button
          type="submit"
          className="px-6 py-3 bg-[#1e6cf3] rounded-lg font-semibold"
          disabled={!selectedUser}
        >
          Submit
        </button>
        <button type="button" className="px-6 py-3 bg-[#22333a] rounded-lg">
          Cancel
        </button>
      </div>
    </form>
  );
}

function QtySettingsForm({ selectedUser }) {
  const [exchange, setExchange] = useState('');
  const [symbols, setSymbols] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSymbols, setSelectedSymbols] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (exchange) {
      setLoading(true);
      api.get(`/instruments/${exchange}`)
        .then(response => {
          setSymbols(response.data.map(instrument => instrument.tradingsymbol));
          setLoading(false);
        })
        .catch(error => {
          console.error('Failed to fetch instruments:', error);
          setSymbols([]);
          setLoading(false);
        });
    } else {
      setSymbols([]);
    }
    setSelectedSymbols([]);
    setSearchTerm('');
  }, [exchange]);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedSymbols(filteredSymbols);
    } else {
      setSelectedSymbols([]);
    }
  };

  const handleSymbolChange = (symbol) => {
    setSelectedSymbols((prev) =>
      prev.includes(symbol)
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedUser) {
      alert("Please select a user first.");
      return;
    }

    try {
      await api.put(`/admin/users/${selectedUser.id}/script-preference`, {
        exchange,
        symbols: selectedSymbols,
      });
      alert('Settings updated successfully!');
    } catch (error) {
      console.error('Failed to update settings:', error);
      alert('Failed to update settings.');
    }
  };

  const filteredSymbols = symbols.filter(s => s.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="text-sm">Username</label>
      <input
        className="w-full rounded-lg px-4 py-3 bg-gray-900 outline-none"
        placeholder="Username"
        value={selectedUser ? selectedUser.name : 'No user selected'}
        disabled
      />

      <label className="text-sm">Exchange Type Select</label>
      <select
        className="w-full rounded-lg px-4 py-3 bg-gray-900 outline-none"
        value={exchange}
        onChange={(e) => setExchange(e.target.value)}
        disabled={!selectedUser}
      >
        <option value="">Select an Exchange</option>
        <option value="NSE">NSE</option>
        <option value="BSE">BSE</option>
        <option value="MCX">MCX</option>
        <option value="Forex">Forex</option>
        <option value="Crypto">Crypto</option>
      </select>

      {exchange && (
        <>
          <label className="text-sm">Symbol</label>
          <input
            className="w-full rounded-lg px-4 py-3 bg-gray-900 pr-10 outline-none"
            placeholder="Search Symbol"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="bg-gray-900 p-4 rounded-lg max-h-60 overflow-y-auto">
            {loading ? (
              <p>Loading symbols...</p>
            ) : (
              <>
                <div className="flex items-center mb-2">
                  <input
                    type="checkbox"
                    onChange={handleSelectAll}
                    checked={selectedSymbols.length === filteredSymbols.length && filteredSymbols.length > 0}
                    className="mr-2"
                  />
                  <label>Select All</label>
                </div>
                {filteredSymbols.map((symbol) => (
                  <div key={symbol} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedSymbols.includes(symbol)}
                      onChange={() => handleSymbolChange(symbol)}
                      className="mr-2"
                    />
                    <label>{symbol}</label>
                  </div>
                ))}
              </>
            )}
          </div>
        </>
      )}

      <button
        type="submit"
        className="px-6 py-3 bg-[#1e6cf3] rounded-lg font-semibold mt-4"
        disabled={!selectedUser || !exchange}
      >
        Update
      </button>
    </form>
  );
}

function LedgerUpdateForm({ selectedUser }) {
  const [amount, setAmount] = useState(0);
  const [remarks, setRemarks] = useState("");

  useEffect(() => {
    setAmount(0);
    setRemarks("");
  }, [selectedUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedUser) {
      alert("Please select a user first.");
      return;
    }
    try {
      const { data } = await api.post(`/admin/users/${selectedUser.id}/ledger`, {
        amount,
        remarks,
      });
      alert("Ledger updated successfully!");
    } catch (error) {
      console.error("Failed to update ledger", error);
      alert("Failed to update ledger.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="text-sm">Username: {selectedUser?.name || 'N/A'}</label>
      
      <label className="text-sm">Amount</label>
      <input
        className="w-full rounded-lg px-4 py-3 bg-gray-900 outline-none"
        placeholder="Amount"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        disabled={!selectedUser}
      />

      <label className="text-sm">Remarks</label>
      <input
        className="w-full rounded-lg px-4 py-3 bg-gray-900 outline-none"
        placeholder="Remarks"
        value={remarks}
        onChange={(e) => setRemarks(e.target.value)}
        disabled={!selectedUser}
      />

      <button
        type="submit"
        className="px-6 py-3 bg-[#1e6cf3] rounded-lg font-semibold mt-4"
        disabled={!selectedUser}
      >
        Submit
      </button>
    </form>
  );
}

function CopySettingsForm() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* Transfer Settings */}
      <div className="bg-gray-900 rounded-lg p-6">
        <h3 className="text-xl font-semibold mb-3">Transfer Settings</h3>

        <label className="text-sm">Userid</label>
        <input className="w-full mb-4 rounded-lg px-4 py-3 bg-gray-800" placeholder="Username" />

        <label className="text-sm">User To Copy From</label>
        <Select placeholder="Select or search a user..." />

        <button className="px-6 py-3 bg-[#1e6cf3] rounded-lg font-semibold mt-6">
          Copy User
        </button>
      </div>

      {/* Link User */}
      <div className="bg-gray-900 rounded-lg p-6">
        <h3 className="text-xl font-semibold mb-3">Link User to Broker</h3>

        <label className="text-sm">Username</label>
        <input className="w-full mb-4 rounded-lg px-4 py-3 bg-gray-800" placeholder="Username" />

        <label className="text-sm">Select Broker</label>
        <Select placeholder="Select or search a broker..." />

        <button className="px-6 py-3 bg-[#1e6cf3] rounded-lg font-semibold mt-6">
          Transfer User
        </button>
      </div>

    </div>
  );
}

function ModuleForm({ title, onHide, fields }) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{title} Settings</h3>
        <button 
          onClick={onHide}
          className="px-4 py-2 bg-red-600 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
        >
          Hide {title}
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map((field, index) => (
          <div key={index}>
            <label className="text-sm text-gray-300 block mb-1">{field.label}:</label>
            {field.type === 'select' ? (
              <select 
                className="w-full rounded-lg px-4 py-2 bg-gray-900 border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                defaultValue={field.defaultValue || ''}
              >
                {field.options && field.options.map((option, i) => (
                  <option key={i} value={option.value || option}>
                    {option.label || option}
                  </option>
                ))}
              </select>
            ) : (
              <input 
                type={field.type || 'text'} 
                className="w-full rounded-lg px-4 py-2 bg-gray-900 border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                placeholder={field.placeholder || '0'}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const createModuleConfig = (moduleName) => ({
  fields: [
    { label: `${moduleName} Max Exch Lots`, type: 'number' },
    { 
      label: `${moduleName} Commission Type`, 
      type: 'select',
      options: ['Select', 'Percentage', 'Fixed']
    },
    { label: `${moduleName} Max Lots`, type: 'number' },
    { label: `${moduleName} Min Lots`, type: 'number' },
    { label: `${moduleName} Order Lots`, type: 'number' },
    { label: `${moduleName} Intraday`, type: 'number' },
    { label: `${moduleName} Holding`, type: 'number' },
  ]
});

const moduleConfigs = {
  MCX: createModuleConfig('MCX'),
  MCXOPTBUY: createModuleConfig('MCXOPTBUY'),
  MCXOPTSELL: createModuleConfig('MCXOPTSELL'),
  MCXOPT: createModuleConfig('MCXOPT'),
  NSE: createModuleConfig('NSE'),
  IDXNSE: createModuleConfig('IDXNSE'),
  IDXOPTBUY: createModuleConfig('IDXOPTBUY'),
  IDXOPTSELL: createModuleConfig('IDXOPTSELL'),
  IDXOPT: createModuleConfig('IDXOPT'),
  STKOPTBUY: createModuleConfig('STKOPTBUY'),
  STKOPTSELL: createModuleConfig('STKOPTSELL'),
  STKOPT: createModuleConfig('STKOPT'),
  STKNSE: createModuleConfig('STKNSE'),
  STKEQ: createModuleConfig('STKEQ'),
  BSEOPTBUY: createModuleConfig('BSEOPTBUY'),
  BSEOPTSELL: createModuleConfig('BSEOPTSELL'),
  BSEOPT: createModuleConfig('BSEOPT'),
  IDXBSE: createModuleConfig('IDXBSE'),
  CRYPTO: createModuleConfig('CRYPTO'),
  COMEX: createModuleConfig('COMEX'),
  GLOBALIND: createModuleConfig('GLOBALIND')
};

function MultipleSettingsForm() {
  const [visibleModules, setVisibleModules] = useState({});

  const toggleModule = (moduleName) => {
    setVisibleModules(prev => ({
      ...prev,
      [moduleName]: !prev[moduleName]
    }));
  };

  const moduleButtons = [
    'MCX', 'MCXOPTBUY', 'MCXOPTSELL', 'MCXOPT', 'NSE', 'IDXNSE', 'IDXOPTBUY', 
    'IDXOPTSELL', 'IDXOPT', 'STKOPTBUY', 'STKOPTSELL', 'STKOPT', 'STKNSE', 
    'STKEQ', 'BSEOPTBUY', 'BSEOPTSELL', 'BSEOPT', 'IDXBSE', 'CRYPTO', 'COMEX', 'GLOBALIND'
  ];

  return (
    <div className="grid grid-cols-12 gap-6">
      {/* Left long form */}
      <div className="col-span-12 lg:col-span-8">
        {[
          "Ledger Balance Close (%) (zero)",
          "Profit Trade Hold Min Seconds (zero)",
          "Loss Trade Hold Min Seconds (zero)",
        ].map((label, i) => (
          <React.Fragment key={i}>
            <label className="text-sm">{label}</label>
            <input className="w-full mb-4 rounded-lg px-4 py-3 bg-gray-900" placeholder={label} />
          </React.Fragment>
        ))}

        {/* Module buttons with their forms */}
        <div className="space-y-4">
          {moduleButtons.map(moduleName => (
            <div key={moduleName} className="space-y-2">
              <button
                onClick={() => toggleModule(moduleName)}
                className={`px-6 py-3 w-full rounded-lg text-left font-semibold transition-colors ${
                  visibleModules[moduleName] 
                    ? 'bg-blue-900 hover:bg-blue-800' 
                    : 'bg-gray-900 hover:bg-gray-700'
                }`}
              >
                {visibleModules[moduleName] ? `Hide ${moduleName}` : `Show ${moduleName}`}
              </button>
              
              {visibleModules[moduleName] && moduleConfigs[moduleName] && (
                <div className="ml-6">
                  <ModuleForm
                    title={moduleName}
                    onHide={() => toggleModule(moduleName)}
                    fields={moduleConfigs[moduleName].fields}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Qty Settings Section */}
        <div className="mt-8 space-y-4 p-6 bg-gray-900 rounded-lg">
          <h2 className="text-xl font-bold mb-2">Qty Settings</h2>
          <p className="text-sm text-gray-400 mb-4">Custom Settings for script which will override the default settings</p>

          <div className="flex items-center justify-between mb-4">
            <span className="text-sm">Block Limit Above/Below High Low</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between mb-6">
            <span className="text-sm">Block Limit Between High Low</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Type Select</label>
              <select className="w-full rounded-lg px-4 py-2 bg-gray-800 border border-gray-700 text-sm">
                <option value="">Select an option</option>
                <option value="option1">Option 1</option>
                <option value="option2">Option 2</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1">Select Symbol</label>
              <input 
                type="text" 
                placeholder="Select Symbol" 
                className="w-full rounded-lg px-4 py-2 bg-gray-800 border border-gray-700 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Type Select</label>
              <select className="w-full rounded-lg px-4 py-2 bg-gray-800 border border-gray-700 text-sm">
                <option value="">Select an option</option>
                <option value="optionA">Option A</option>
                <option value="optionB">Option B</option>
              </select>
            </div>
          </div>

          <button className="w-full mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg text-sm">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

function NotificationsForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [broker, setBroker] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);

  // Example user list
  const users = [
    { userid: "EGDEMO123", username: "EASY GROW DEMO" }
  ];

  const filteredUsers = users.filter((u) =>
    u.userid.toLowerCase().includes(search.toLowerCase()) ||
    u.username.toLowerCase().includes(search.toLowerCase())
  );

  const toggleUser = (id) => {
    setSelectedUsers((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  const selectAll = () => {
    setSelectedUsers(users.map((u) => u.userid));
  };

  return (
    <div className="space-y-5 text-white">

      {/* Title */}
      <h2 className="text-2xl font-bold">Send Notification</h2>

      {/* Input: Title */}
      <input
        className="w-full p-3 rounded-lg bg-gray-900 outline-none"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Input: Content */}
      <textarea
        rows={3}
        className="w-full p-3 rounded-lg bg-gray-900 outline-none"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {/* Select All */}
      <button
        onClick={selectAll}
        className="w-full p-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold"
      >
        Select All
      </button>

      {/* Broker Dropdown */}
      <select
        className="w-full p-3 bg-gray-900 rounded-lg outline-none"
        value={broker}
        onChange={(e) => setBroker(e.target.value)}
      >
        <option value="">Select Broker</option>
        <option>Angel One</option>
        <option>Zerodha</option>
        <option>Fyers</option>
        <option>Alice Blue</option>
      </select>

      {/* Search Input */}
      <input
        className="w-full p-3 rounded-lg bg-gray-900 outline-none"
        placeholder="Search Client"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* User Table */}
      <div className="mt-4">
        <div className="grid grid-cols-3 bg-gray-700 p-2 rounded-t-lg text-sm font-semibold">
          <span>Checkbox</span>
          <span>UserID</span>
          <span>Username</span>
        </div>

        <div className="divide-y divide-gray-700">
          {filteredUsers.map((u, i) => (
            <div key={i} className="grid grid-cols-3 p-3 items-center text-sm">
              <input
                type="checkbox"
                checked={selectedUsers.includes(u.userid)}
                onChange={() => toggleUser(u.userid)}
              />
              <span>{u.userid}</span>
              <span>{u.username}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center text-sm pt-3">
        <span>Page 1 of 1</span>
        <div className="flex gap-5">
          <button className="hover:underline">Previous</button>
          <button className="hover:underline">Next</button>
        </div>
      </div>

      {/* Send Notification */}
      <button className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold">
        Send Notifications
      </button>
    </div>
  );
}


function DeleteUserForm({ selectedUser }) {
  const [usernameConfirmation, setUsernameConfirmation] = useState("");

  const handleDelete = async () => {
    if (!selectedUser) {
      alert("Please select a user first.");
      return;
    }
    if (usernameConfirmation !== selectedUser.name) {
      alert("Please type the username correctly to confirm.");
      return;
    }
    if (window.confirm(`Are you sure you want to delete user ${selectedUser.name}? This action cannot be undone.`)) {
      try {
        await api.delete(`/admin/users/${selectedUser.id}`);
        alert("User deleted successfully!");
        setUsernameConfirmation("");
      } catch (error) {
        console.error("Failed to delete user", error);
        alert("Failed to delete user.");
      }
    }
  };

  return (
    <div className="space-y-4">

      <div className="text-gray-300 text-sm">
        Deleting a user is permanent. This action cannot be undone. To confirm, please type the username of the selected user.
      </div>

      <label className="text-sm">Username: {selectedUser?.name || 'N/A'}</label>
      <input
        className="w-full rounded-lg px-4 py-3 bg-[#062022]"
        placeholder="Type username to confirm"
        value={usernameConfirmation}
        onChange={(e) => setUsernameConfirmation(e.target.value)}
        disabled={!selectedUser}
      />

      <div className="flex gap-3">
        <button
          onClick={handleDelete}
          className="px-6 py-3 bg-red-600 rounded-lg font-semibold"
          disabled={!selectedUser || usernameConfirmation !== selectedUser?.name}
        >
          Delete User
        </button>
        <button type="button" className="px-6 py-3 bg-[#22333a] rounded-lg">Cancel</button>
      </div>
    </div>
  );
}
