import React from "react";

function CryptoCard({ name, symbol, price, change }) {
  return (
    <div className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{symbol}</p>
          <p className="text-lg font-semibold text-gray-900">{name}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-gray-900">${Number(price).toLocaleString()}</p>
          <p className={`text-sm font-medium ${String(change).includes("-") ? "text-red-600" : "text-green-600"}`}>
            {change}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CryptoCard;
