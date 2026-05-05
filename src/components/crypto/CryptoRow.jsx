import { Link } from "react-router-dom";

function CryptoRow({ crypto }) {
  return (
    <Link
      to={`/asset/${crypto.id}`}
      className="grid grid-cols-5 gap-4 px-6 py-5 hover:bg-gray-50 transition"
    >
      {/* Name & Symbol */}
      <div className="col-span-2 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
          <span className="text-blue-600 font-bold text-lg">
            {crypto.symbol.charAt(0)}
          </span>
        </div>
        <div>
          <div className="font-semibold text-gray-900">{crypto.name}</div>
          <div className="text-sm text-gray-500">{crypto.symbol}</div>
        </div>
      </div>

      {/* Price */}
      <div className="text-right font-semibold text-gray-900">
        ${crypto.price.toLocaleString()}
      </div>

      {/* 24h Change */}
      <div className={`text-right font-medium ${crypto.change.includes("-") ? "text-red-500" : "text-green-500"}`}>
        {crypto.change}
      </div>

      {/* Market Cap */}
      <div className="text-right text-gray-700">
        ${crypto.marketCap}
      </div>
    </Link>
  );
}

export default CryptoRow;