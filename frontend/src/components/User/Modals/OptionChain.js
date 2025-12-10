import React from 'react';
import { useLocation } from 'react-router-dom';

const OptionChain = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const instrument = JSON.parse(decodeURIComponent(params.get('instrument')));

  const handlePlaceOrder = (option) => {
    // This is where you would communicate the selected option back to the OrderPlacementModal.
    // This could be done using a variety of methods, such as:
    // - Using a state management library like Redux or Zustand.
    // - Using the `window.opener` object to call a function on the parent window.
    // - Using a custom event listener.

    // For now, I will just log the selected option to the console.
    console.log('Placing order for option:', option);
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Option Chain for {instrument.symbol}</h2>
      <p>Option chain content will go here.</p>
      {/* Example of how you might display the option chain */}
      <div className="mt-4">
        <h3 className="text-xl font-bold mb-2">Calls</h3>
        <table className="w-full">
          <thead>
            <tr>
              <th className="px-4 py-2">Strike</th>
              <th className="px-4 py-2">LTP</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {/* Example row */}
            <tr>
              <td className="border px-4 py-2">100</td>
              <td className="border px-4 py-2">10</td>
              <td className="border px-4 py-2">
                <button
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                  onClick={() => handlePlaceOrder({ strike: 100, type: 'call' })}
                >
                  Place Order
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OptionChain;
