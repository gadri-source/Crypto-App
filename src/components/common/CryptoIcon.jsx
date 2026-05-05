import React from "react";

/**
 * CryptoIcon Component
 * Displays cryptocurrency icons using the cryptocurrency-icons package
 * @param {string} symbol - Cryptocurrency symbol (e.g., 'BTC', 'ETH')
 * @param {string} size - Size class (default: 'w-10 h-10')
 * @param {string} className - Additional CSS classes
 */
function CryptoIcon({ symbol, size = "w-10 h-10", className = "" }) {
  // Map common symbols to their icon filenames
  const symbolMap = {
    btc: "btc",
    eth: "eth",
    usdt: "usdt",
    bnb: "bnb",
    sol: "sol",
    xrp: "xrp",
    ada: "ada",
    doge: "doge",
    avax: "avax",
    dot: "dot",
    matic: "matic",
    ltc: "ltc",
    link: "link",
    xlm: "xlm",
    uni: "uni",
  };

  const iconSymbol = symbolMap[symbol?.toLowerCase()] || "generic";

  // Use the CDN path for cryptocurrency icons
  const iconUrl = `https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/svg/color/${iconSymbol}.svg`;

  return (
    <>
      <img
        src={iconUrl}
        alt={`${symbol} icon`}
        className={`${size} ${className}`}
        onError={(e) => {
          // Fallback to a gradient circle if icon fails to load
          e.target.style.display = "none";
          if (e.target.nextSibling) {
            e.target.nextSibling.style.display = "flex";
          }
        }}
      />
      <div
        className={`${size} ${className} bg-linear-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center hidden`}
      >
        <span className="text-white font-bold text-lg">
          {symbol?.charAt(0) || "?"}
        </span>
      </div>
    </>
  );
}

export default CryptoIcon;
