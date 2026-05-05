import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
// import cryptoData from "../data/cryptoData";
const cryptoData = [];
import CryptoIcon from "../components/common/CryptoIcon";

function AssetDetail() {
  const { id } = useParams();
  const crypto = cryptoData.find((item) => item.id === id);
  const [amount, setAmount] = useState("");
  const [tab, setTab] = useState("buy");

  if (!crypto) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="px-6 py-20 mx-auto text-center max-w-7xl">
          <h1 className="mb-4 text-3xl font-bold text-gray-900">Cryptocurrency not found</h1>
          <Link to="/explore" className="text-blue-600 hover:underline">
            ← Back to Explore
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const calculateValue = () => {
    if (!amount || isNaN(amount)) return "0.00";
    return (parseFloat(amount) * crypto.price).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="px-6 py-12 mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link to="/explore" className="text-blue-600 hover:underline">
            ← Back to Explore
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="p-8 mb-6 bg-white rounded-lg shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <CryptoIcon symbol={crypto.symbol} size="w-16 h-16" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{crypto.name}</h1>
                  <p className="text-gray-500">{crypto.symbol}</p>
                </div>
              </div>

              <div className="pt-6 border-t">
                <div className="flex items-end gap-4 mb-2">
                  <span className="text-5xl font-bold text-gray-900">
                    ${crypto.price.toLocaleString()}
                  </span>
                  <span className={`text-2xl font-semibold mb-2 ${crypto.change.includes("-") ? "text-red-500" : "text-green-500"}`}>
                    {crypto.change}
                  </span>
                </div>
                <p className="text-gray-500">Last 24 hours</p>
              </div>
            </div>

            {/* Stats */}
            <div className="p-8 mb-6 bg-white rounded-lg shadow-sm">
              <h2 className="mb-6 text-2xl font-bold text-gray-900">{crypto.name} Stats</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="mb-2 text-gray-500">Market Cap</p>
                  <p className="text-xl font-semibold text-gray-900">${crypto.marketCap}</p>
                </div>
                <div>
                  <p className="mb-2 text-gray-500">Volume (24h)</p>
                  <p className="text-xl font-semibold text-gray-900">${crypto.volume}</p>
                </div>
                <div>
                  <p className="mb-2 text-gray-500">Circulating Supply</p>
                  <p className="text-xl font-semibold text-gray-900">N/A</p>
                </div>
                <div>
                  <p className="mb-2 text-gray-500">All Time High</p>
                  <p className="text-xl font-semibold text-gray-900">N/A</p>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="p-8 bg-white rounded-lg shadow-sm">
              <h2 className="mb-4 text-2xl font-bold text-gray-900">About {crypto.name}</h2>
              <p className="mb-4 leading-relaxed text-gray-700">
                {crypto.name} ({crypto.symbol}) is a cryptocurrency. Users are able to generate {crypto.symbol} through the process of mining.
              </p>
              <p className="leading-relaxed text-gray-700">
                The current price of {crypto.name} is ${crypto.price.toLocaleString()} with a 24-hour trading volume of ${crypto.volume}. 
                The price is {crypto.change.includes("-") ? "down" : "up"} {crypto.change} in the last 24 hours.
              </p>
            </div>
          </div>

          {/* Sidebar - Buy/Sell Card */}
          <div className="lg:col-span-1">
            <div className="sticky p-6 bg-white rounded-lg shadow-sm top-24">
              <h3 className="mb-6 text-xl font-bold text-gray-900">Trade {crypto.symbol}</h3>
              
              {/* Tabs */}
              <div className="flex mb-6 border-b">
                <button
                  onClick={() => setTab("buy")}
                  className={`flex-1 pb-3 font-semibold transition ${
                    tab === "buy"
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setTab("sell")}
                  className={`flex-1 pb-3 font-semibold transition ${
                    tab === "sell"
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Sell
                </button>
              </div>

              {/* Amount Input */}
              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Amount ({crypto.symbol})
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Value Display */}
              <div className="p-4 mb-6 rounded-lg bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">1 {crypto.symbol} =</span>
                  <span className="font-semibold text-gray-900">${crypto.price.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total:</span>
                  <span className="text-xl font-bold text-gray-900">${calculateValue()}</span>
                </div>
              </div>

              {/* Action Button */}
              <Link 
                to="/signin"
                className={`inline-flex items-center justify-center w-full px-6 py-3 text-base font-semibold text-white transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  tab === "buy" ? "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500" : "bg-red-600 hover:bg-red-700 focus:ring-red-500"
                }`}
              >
                {tab === "buy" ? "Buy" : "Sell"} {crypto.symbol}
              </Link>

              <p className="mt-4 text-xs text-center text-gray-500">
                Sign in to start trading
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default AssetDetail;