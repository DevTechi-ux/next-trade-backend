// src/components/Modals/OrderPlacementModal.js
import { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';

const OrderPlacementModal = ({ instrument, onClose }) => {
  const [orderType, setOrderType] = useState('MARKET');
  const [orderSide, setOrderSide] = useState('BUY');
  const [quantity, setQuantity] = useState(1);
  const [isStopLossTarget, setIsStopLossTarget] = useState(false);
  const [showOptionChain, setShowOptionChain] = useState(false);
  const [stopLoss, setStopLoss] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [limitPrice, setLimitPrice] = useState('');

  const maxLots = 50;
  const lotSize = 35;
  const baseMargin = 2079;
  const marginLimit = 85157;

  // Calculate margin and carry based on quantity
  const calculatedMargin = baseMargin * quantity;
  const calculatedCarry = baseMargin * quantity; // Assuming carry is same as margin for now

  const handleQuantityChange = (e) => {
    let value = parseInt(e.target.value) || 0;
    if (value > maxLots) value = maxLots;
    if (value < 1) value = 1;
    setQuantity(value);
  };

  const handleIncrement = () => {
    if (quantity < maxLots) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle order submission logic here
    console.log('Order placed:', { orderType, orderSide, quantity, instrument });
    onClose();
  };

  const handleOpenOptionChain = () => {
    const url = `/option-chain?instrument=${encodeURIComponent(JSON.stringify(instrument))}`;
    window.open(url, '_blank', 'width=800,height=600');
  };

  const toggleOptionChain = () => {
    setShowOptionChain(!showOptionChain);
  };

  if (!instrument) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-md flex flex-col max-h-[95vh]">
        {/* Modal Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Place Order</h3>
          <div className="flex items-center space-x-2">
            <button 
              onClick={toggleOptionChain}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm font-medium flex items-center transition-colors"
            >
              Option Chain
              <ChevronDown size={16} className={`ml-1 transition-transform ${showOptionChain ? 'rotate-180' : ''}`} />
            </button>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Option Chain Panel */}
        {showOptionChain && (
          <div className="bg-gray-50 dark:bg-gray-800 p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="text-center py-2 text-sm text-gray-500 dark:text-gray-400">
              Option Chain will be displayed here
            </div>
          </div>
        )}

        <div className="p-6 overflow-y-auto flex-1">
          {/* Market Data Header */}
          <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mb-6">
            <span>H <span className="font-medium text-gray-700 dark:text-gray-300">{instrument.high}</span> L <span className="font-medium text-gray-700 dark:text-gray-300">{instrument.low}</span> O <span className="font-medium text-gray-700 dark:text-gray-300">{instrument.open}</span></span>
            <span className="font-medium text-gray-700 dark:text-gray-300">02:17:40 pm</span>
          </div>

          {/* Order Type Toggle */}
          <div className="flex rounded-md shadow-sm mb-6">
            <button
              className={`flex-1 py-2 px-4 rounded-l-md transition-colors ${orderType === 'MARKET' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
              onClick={() => setOrderType('MARKET')}
            >
              Market
            </button>
            <button
              className={`flex-1 py-2 px-4 rounded-r-md transition-colors ${orderType === 'LIMIT' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
              onClick={() => setOrderType('LIMIT')}
            >
              Limit
            </button>
          </div>

          {/* Limit Price Input */}
          {orderType === 'LIMIT' && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Limit Price</label>
              <input
                type="number"
                value={limitPrice}
                onChange={(e) => setLimitPrice(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter limit price"
              />
            </div>
          )}

          {/* Order Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Quantity (Lots)</label>
            <div className="relative flex items-center">
              <button
                onClick={handleDecrement}
                className="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-l-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                onChange={handleQuantityChange}
                className="w-24 text-center bg-gray-50 dark:bg-gray-800 border-t border-b border-gray-300 dark:border-gray-600 px-3 py-2 text-gray-900 dark:text-white"
                min="1"
                max={maxLots}
              />
              <button
                onClick={handleIncrement}
                className="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-r-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Instrument Info */}
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-6 border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-bold text-lg text-gray-800 dark:text-white">{instrument.symbol}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">{instrument.expiry} LTP: {instrument.ltp}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-800 dark:text-white">{instrument.ltp}</p>
                <p className={`text-sm font-medium ${parseFloat(instrument.change) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {instrument.change} ({instrument.changePercent})
                </p>
              </div>
            </div>
          </div>

          {/* Stop Loss & Target */}
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Stop Loss & Target</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={isStopLossTarget} 
                  onChange={() => setIsStopLossTarget(!isStopLossTarget)} 
                />
                <div className="w-11 h-6 bg-gray-300 dark:bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
              </label>
            </div>
            {isStopLossTarget && (
              <div className="space-y-4 mt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Stop Loss</label>
                  <input
                    type="number"
                    value={stopLoss}
                    onChange={(e) => setStopLoss(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Stop Loss Price"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Target Price</label>
                  <input
                    type="number"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Target Price"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Order Info */}
          <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex justify-between">
              <span>Max Lots:</span>
              <span className="font-medium text-gray-800 dark:text-white">{maxLots}</span>
            </div>
            <div className="flex justify-between">
              <span>Order Lots:</span>
              <span className="font-medium text-gray-800 dark:text-white">{quantity}</span>
            </div>
            <div className="flex justify-between">
              <span>Lot Size:</span>
              <span className="font-medium text-gray-800 dark:text-white">{lotSize}</span>
            </div>
            <div className="flex justify-between">
              <span>Total Qty:</span>
              <span className="font-medium text-gray-800 dark:text-white">{quantity * lotSize}</span>
            </div>
            <hr className="border-gray-200 dark:border-gray-700 my-2" />
            <div className="flex justify-between">
              <span>Margin Required:</span>
              <span className="font-medium text-gray-800 dark:text-white">₹{calculatedMargin.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Carry:</span>
              <span className="font-medium text-gray-800 dark:text-white">₹{calculatedCarry.toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-semibold text-gray-800 dark:text-white">
              <span>Available Margin:</span>
              <span>₹{marginLimit.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-gray-50 dark:bg-gray-900 p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex space-x-4">
            <button
              onClick={() => { setOrderSide('BUY'); handleSubmit(); }}
              className="flex-1 py-3 rounded-md font-semibold text-white bg-green-500 hover:bg-green-600 transition-colors"
            >
              BUY
            </button>
            <button
              onClick={() => { setOrderSide('SELL'); handleSubmit(); }}
              className="flex-1 py-3 rounded-md font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors"
            >
              SELL
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPlacementModal;