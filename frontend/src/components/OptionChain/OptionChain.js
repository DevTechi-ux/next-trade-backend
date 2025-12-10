import React from 'react';

const OptionChain = ({ 
  underlyingPrice,
  strikePrices = [],
  onSelectOption,
  selectedStrike = null 
}) => {
  // Generate strike prices if not provided
  const strikes = strikePrices.length > 0 
    ? strikePrices 
    : Array.from({ length: 11 }, (_, i) => underlyingPrice - 500 + (i * 100));

  return (
    <div className="overflow-auto max-h-96 bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      <div className="min-w-max">
        {/* Header */}
        <div className="grid grid-cols-3 bg-gray-200 dark:bg-gray-900 font-semibold text-sm text-gray-700 dark:text-gray-300">
          <div className="p-2 text-center">CALLS</div>
          <div className="p-2 text-center border-l border-r border-gray-300 dark:border-gray-600">STRIKE</div>
          <div className="p-2 text-center">PUTS</div>
        </div>

        {/* Rows */}
        {strikes.map((strike) => {
          const isATM = Math.abs(strike - underlyingPrice) < 50; // Considered ATM if within 50 points
          const rowClass = `grid grid-cols-3 text-sm ${
            isATM ? 'bg-yellow-50 dark:bg-yellow-900 bg-opacity-30' : 'hover:bg-gray-50 dark:hover:bg-gray-750'
          } border-b border-gray-200 dark:border-gray-700`;
          
          const cellClass = (isCall = false) => 
            `p-2 text-center cursor-pointer ${isCall ? 'text-green-500 hover:bg-green-50 dark:hover:bg-green-900' : 'text-red-500 hover:bg-red-50 dark:hover:bg-red-900'}`;

          return (
            <div 
              key={strike} 
              className={rowClass}
              onClick={() => onSelectOption(strike)}
            >
              {/* Call Option */}
              <div className={cellClass(true)}>
                <div>{(Math.random() * 100).toFixed(2)}</div>
                <div className="text-xs text-gray-500">{(Math.random() * 1000).toFixed(0)}</div>
              </div>
              
              {/* Strike Price */}
              <div className="p-2 text-center border-l border-r border-gray-200 dark:border-gray-700 font-semibold">
                {strike}
                {isATM && <div className="text-xs text-yellow-600 dark:text-yellow-400">ATM</div>}
              </div>
              
              {/* Put Option */}
              <div className={cellClass()}>
                <div>{(Math.random() * 100).toFixed(2)}</div>
                <div className="text-xs text-gray-500">{(Math.random() * 1000).toFixed(0)}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OptionChain;
