import { useState, useEffect, useRef } from "react";
import { Area, AreaChart, Line, LineChart, ResponsiveContainer } from "recharts";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import CryptoIcon from "../components/common/CryptoIcon";
import useApi from "../hooks/useApi.js";

const buildSeries = (start, deltas) => {
  let value = start;
  return deltas.map((delta, index) => {
    value += delta;
    return { index, value: Number(value.toFixed(2)) };
  });
};

const buildSparklineData = (change) => {
  const isDown = change.includes("-");
  const points = isDown
    ? [74, 72, 70, 69, 67, 65, 64]
    : [62, 63, 65, 66, 68, 70, 72];

  return points.map((value, index) => ({ index, value }));
};

function Explore() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("marketCap");
  const [filter, setFilter] = useState("all");
  const [currentGraphIndex, setCurrentGraphIndex] = useState(0);
  const [assetFilter, setAssetFilter] = useState("All assets");
  const [assetDropdownOpen, setAssetDropdownOpen] = useState(false);
  const [timeframe, setTimeframe] = useState("1D");
  const [timeframeDropdownOpen, setTimeframeDropdownOpen] = useState(false);
  const [currency, setCurrency] = useState("GHS");
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);
  const [currencySearch, setCurrencySearch] = useState("");
  const [rowCount, setRowCount] = useState("10 rows");
  const [rowCountDropdownOpen, setRowCountDropdownOpen] = useState(false);
  const [sortColumn, setSortColumn] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [moverStartIndex, setMoverStartIndex] = useState(0);
  const api = useApi();
  const [cryptoList, setCryptoList] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [assetType, setAssetType] = useState('all');
  
  const assetDropdownRef = useRef(null);
  const timeframeDropdownRef = useRef(null);
  const currencyDropdownRef = useRef(null);
  const rowCountDropdownRef = useRef(null);


   // Filter dynamic data
  const filteredData = cryptoList.filter(crypto => {
    const matchesSearch = 
      crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = 
      filter === "all" ||
      (filter === "gainers" && !crypto.change.includes("-")) ||
      (filter === "losers" && crypto.change.includes("-"));

    return matchesSearch && matchesFilter;
  });

  // Asset filter options
  const assetOptions = [
    { name: "All assets", icon: "globe" },
    { name: "Tradeable", icon: "candlestick" },
    { name: "New", icon: "diamond" },
    { name: "Gainers", icon: "up-arrow" },
    { name: "Losers", icon: "down-arrow" },
  ];

  // Timeframe options
  const timeframeOptions = ["1H", "1D", "1W", "1M", "1Y"];

  // Currency options with countries (A-Z)
  const currencyOptions = [
    { code: "AED", country: "United Arab Emirates" },
    { code: "ARS", country: "Argentina" },
    { code: "AUD", country: "Australia" },
    { code: "BDT", country: "Bangladesh" },
    { code: "BHD", country: "Bahrain" },
    { code: "BMD", country: "Bermuda" },
    { code: "BRL", country: "Brazil" },
    { code: "CAD", country: "Canada" },
    { code: "CHF", country: "Switzerland" },
    { code: "CLP", country: "Chile" },
    { code: "CNY", country: "China" },
    { code: "COP", country: "Colombia" },
    { code: "CZK", country: "Czech Republic" },
    { code: "DKK", country: "Denmark" },
    { code: "EGP", country: "Egypt" },
    { code: "EUR", country: "Europe" },
    { code: "GBP", country: "United Kingdom" },
    { code: "GHS", country: "Ghana" },
    { code: "HKD", country: "Hong Kong" },
    { code: "HUF", country: "Hungary" },
    { code: "IDR", country: "Indonesia" },
    { code: "ILS", country: "Israel" },
    { code: "INR", country: "India" },
    { code: "JPY", country: "Japan" },
    { code: "KES", country: "Kenya" },
    { code: "KRW", country: "South Korea" },
    { code: "KWD", country: "Kuwait" },
    { code: "LBP", country: "Lebanon" },
    { code: "LKR", country: "Sri Lanka" },
    { code: "MAD", country: "Morocco" },
    { code: "MXN", country: "Mexico" },
    { code: "MYR", country: "Malaysia" },
    { code: "NGN", country: "Nigeria" },
    { code: "NOK", country: "Norway" },
    { code: "NZD", country: "New Zealand" },
    { code: "PEN", country: "Peru" },
    { code: "PHP", country: "Philippines" },
    { code: "PKR", country: "Pakistan" },
    { code: "PLN", country: "Poland" },
    { code: "RUB", country: "Russia" },
    { code: "SAR", country: "Saudi Arabia" },
    { code: "SEK", country: "Sweden" },
    { code: "SGD", country: "Singapore" },
    { code: "THB", country: "Thailand" },
    { code: "TRY", country: "Turkey" },
    { code: "TWD", country: "Taiwan" },
    { code: "UAH", country: "Ukraine" },
    { code: "USD", country: "United States" },
    { code: "VEF", country: "Venezuela" },
    { code: "VND", country: "Vietnam" },
    { code: "XAF", country: "Central African CFA" },
    { code: "XOF", country: "West African CFA" },
    { code: "ZAR", country: "South Africa" },
    { code: "ZWL", country: "Zimbabwe" },
  ];

  // Rows per page options
  const rowCountOptions = ["10 rows", "30 rows", "50 rows"];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (assetDropdownRef.current && !assetDropdownRef.current.contains(event.target)) {
        setAssetDropdownOpen(false);
      }
      if (timeframeDropdownRef.current && !timeframeDropdownRef.current.contains(event.target)) {
        setTimeframeDropdownOpen(false);
      }
      if (currencyDropdownRef.current && !currencyDropdownRef.current.contains(event.target)) {
        setCurrencyDropdownOpen(false);
        setCurrencySearch("");
      }
      if (rowCountDropdownRef.current && !rowCountDropdownRef.current.contains(event.target)) {
        setRowCountDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Market statistics data
  const graphData = [
    {
      name: "Total market cap",
      value: "GHS 23.35T",
      change: "2.65%",
      trend: "down",
      series: buildSeries(82, [-2, -1.2, -1.8, 0.4, -2.1, -0.9, -1.5]),
    },
    {
      name: "Trade volume",
      value: "GHS 1.86T",
      change: "20.98%",
      trend: "down",
      series: buildSeries(75, [-3, -1.5, -2.6, -1.2, -3.1, -2.4, -1.8]),
    },
    {
      name: "Buy-sell ratio",
      value: "GHS 0.88",
      change: "14.43%",
      trend: "up",
      series: buildSeries(44, [1.2, 0.8, 1.4, 0.6, 1.1, 1.5, 1.2]),
    },
    {
      name: "BTC dominance",
      value: "59.70%",
      change: "0.49%",
      trend: "down",
      series: buildSeries(66, [-0.3, -0.5, 0.2, -0.4, -0.2, 0.1, -0.4]),
    },
  ];

 

  // Sort crypto data based on sortColumn and sortDirection
  const sortedData = [...filteredData].sort((a, b) => {
    let aVal, bVal;
    
    switch(sortColumn) {
      case "name":
        aVal = a.name;
        bVal = b.name;
        return sortDirection === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      case "price":
        aVal = a.price;
        bVal = b.price;
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
      case "change":
        aVal = parseFloat(a.change.replace("%", ""));
        bVal = parseFloat(b.change.replace("%", ""));
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
      default:
        return 0;
    }
  });

  const itemsPerPage = parseInt(rowCount, 10) || 10;
  const totalPages = Math.max(1, Math.ceil(sortedData.length / itemsPerPage));
  const resolvedCurrentPage = Math.min(currentPage, totalPages);
  const paginatedData = sortedData.slice(
    (resolvedCurrentPage - 1) * itemsPerPage,
    resolvedCurrentPage * itemsPerPage
  );

  const getVisiblePages = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    if (resolvedCurrentPage <= 3) {
      return [1, 2, 3, 4, "...", totalPages];
    }

    if (resolvedCurrentPage >= totalPages - 2) {
      return [1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }

    return [1, "...", resolvedCurrentPage - 1, resolvedCurrentPage, resolvedCurrentPage + 1, "...", totalPages];
  };



  // Load data based on assetFilter mapping
  useEffect(() => {
    const loadData = async () => {
      setDataLoading(true);
      let result;
      if (assetFilter === "All assets" || assetFilter === "Tradeable") {
        result = await api.fetchCrypto();
      } else if (assetFilter === "Gainers") {
        result = await api.fetchGainers();
      } else if (assetFilter === "New") {
        result = await api.fetchNew();
      }
      if (result && result.success) {
        setCryptoList(result.data);
      }
      setDataLoading(false);
    };
    loadData();
  }, [assetFilter]);


  const topMovers = cryptoList
    .sort((a, b) => Math.abs(parseFloat(b.change)) - Math.abs(parseFloat(a.change)))
    .slice(0, 8);

  const visibleMovers = topMovers.slice(moverStartIndex, moverStartIndex + 2);
  const canMovePrev = moverStartIndex > 0;
  const canMoveNext = moverStartIndex + 2 < topMovers.length;

  const handlePrevMovers = () => {
    if (canMovePrev) {
      setMoverStartIndex((prev) => Math.max(prev - 2, 0));
    }
  };

  const handleNextMovers = () => {
    if (canMoveNext) {
      setMoverStartIndex((prev) => prev + 2);
    }
  };

  // Handle column sort
  const handleColumnSort = (column) => {
    setCurrentPage(1);
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
  };

  // Render sort arrow icon
  const renderSortArrow = (column) => {
    if (sortColumn !== column) {
      return <span className="ml-1 text-gray-300">⇅</span>;
    }
    return sortDirection === "asc" ? 
      <span className="ml-1 text-gray-700">▲</span> : 
      <span className="ml-1 text-gray-700">▼</span>;
  };

  // Graph navigation
  const handlePrevGraph = () => {
    setCurrentGraphIndex((prev) => (prev === 0 ? graphData.length - 1 : prev - 1));
  };

  const handleNextGraph = () => {
    setCurrentGraphIndex((prev) => (prev === graphData.length - 1 ? 0 : prev + 1));
  };

  // Get icon for asset filter
  const getAssetIcon = (iconType) => {
    switch(iconType) {
      case "globe":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" strokeWidth="2"/>
          </svg>
        );
      case "candlestick":
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 4h2v3h3v10H8v3H6v-3H3V7h3V4zm12 0h2v5h3v6h-3v5h-2v-5h-3V9h3V4z"/>
          </svg>
        );
      case "diamond":
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L3 10l9 12 9-12L12 2z"/>
          </svg>
        );
      case "up-arrow":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7m0 0H9m8 0v8"/>
          </svg>
        );
      case "down-arrow":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 7L7 17m0 0h8m-8 0V9"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="px-6 py-12 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">
            Explore crypto
          </h1>
        </div>

        {/* Coinbase 50 Index Banner */}
        <div className="p-6 mb-6 bg-white rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="font-medium text-gray-700">Coinbase 50 Index is down</span>
              <div className="flex items-center gap-2 font-semibold text-red-600">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>3.89%</span>
                <span className="text-sm text-gray-500">(24hrs)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar and Market Stats */}
        <div className="p-6 mb-6 bg-white rounded-lg shadow-sm">
          <div className="flex flex-col items-center gap-4 md:flex-row">
            <div className="flex-1 w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for an asset"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full py-3 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <svg
                  className="absolute left-3 top-3.5 w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
            <button className="px-6 py-3 font-medium text-white transition bg-blue-600 rounded-lg hover:bg-blue-700 whitespace-nowrap">
              Market stats
            </button>
          </div>
        </div>

        {/* Market Stats Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Market stats</h2>
            
            {/* Navigation Arrows */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevGraph}
                className="p-2 transition bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                aria-label="Previous graph"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNextGraph}
                className="p-2 transition bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                aria-label="Next graph"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Graphs Section */}
        <div className="p-6 mb-8 bg-white rounded-lg shadow-sm">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {graphData.map((graph, index) => (
              <div 
                key={index}
                className={`p-4 border rounded-lg transition bg-gray-50 ${
                  index === currentGraphIndex 
                    ? 'border-blue-500 ring-2 ring-blue-100' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="mb-1 text-sm text-gray-500">{graph.name}</h3>
                    <p className="text-xl font-bold text-gray-900">{graph.value}</p>
                  </div>
                  <span className={`text-sm font-medium flex items-center gap-1 ${
                    graph.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {graph.trend === 'up' ? '▲' : '▼'} {graph.change}
                  </span>
                </div>
                
                {/* Line Graph Visual */}
                <div style={{ width: '100%', height: 96 }} className="bg-white rounded">
                  <ResponsiveContainer width="100%" height={96}>
                    <AreaChart data={graph.series} margin={{ top: 4, right: 2, left: 2, bottom: 0 }}>


                      <defs>
                        <linearGradient id={`area-${index}`} x1="0" y1="0" x2="0" y2="1">
                          <stop
                            offset="0%"
                            stopColor={graph.trend === "up" ? "#22c55e" : "#ef4444"}
                            stopOpacity={0.28}
                          />
                          <stop
                            offset="100%"
                            stopColor={graph.trend === "up" ? "#22c55e" : "#ef4444"}
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <Area
                        type="natural"
                        dataKey="value"
                        stroke={graph.trend === "up" ? "#22c55e" : "#ef4444"}
                        fill={`url(#area-${index})`}
                        strokeWidth={2.5}
                        isAnimationActive={false}
                        dot={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Crypto Market Prices Section */}
        <div className="mb-8">
          <div className="flex items-baseline gap-2 mb-4">
            <h2 className="text-3xl font-bold text-gray-900">Crypto market prices</h2>
            <span className="text-sm text-gray-500">18,861 assets</span>
          </div>
          
          <p className="mb-2 text-gray-700">
            The overall crypto market is shrinking this week. As of today, the total crypto market capitalization is <span className="font-semibold">23.35 trillion</span>, representing a <span className="font-semibold">3.24% decrease</span> from last week.
          </p>
          
          <a href="#" className="text-sm font-medium text-blue-600 transition hover:text-blue-700">
            Read more
          </a>
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          {/* Asset Filter Dropdown */}
          <div className="relative" ref={assetDropdownRef}>
            <button 
              onClick={() => setAssetDropdownOpen(!assetDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 transition bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              {getAssetIcon(assetOptions.find(opt => opt.name === assetFilter)?.icon)}
              <span>{assetFilter}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {/* Dropdown Menu */}
            {assetDropdownOpen && (
              <div className="absolute left-0 z-10 w-48 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg top-full">
                {assetOptions.map((option) => (
                  <button
                    key={option.name}
                    onClick={() => {
                      setAssetFilter(option.name);
                      setAssetDropdownOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left hover:bg-gray-50 transition first:rounded-t-lg last:rounded-b-lg ${
                      assetFilter === option.name ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                    }`}
                  >
                    {getAssetIcon(option.icon)}
                    <span>{option.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {/* Timeframe Dropdown */}
          <div className="relative" ref={timeframeDropdownRef}>
            <button 
              onClick={() => setTimeframeDropdownOpen(!timeframeDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 transition bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              <span>{timeframe}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {/* Dropdown Menu */}
            {timeframeDropdownOpen && (
              <div className="absolute left-0 z-10 w-32 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg top-full">
                {timeframeOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setTimeframe(option);
                      setTimeframeDropdownOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-sm text-left hover:bg-gray-50 transition first:rounded-t-lg last:rounded-b-lg ${
                      timeframe === option ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {/* Currency Dropdown */}
          <div className="relative" ref={currencyDropdownRef}>
            <button 
              onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 transition bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              <span>{currency}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {/* Dropdown Menu */}
            {currencyDropdownOpen && (
              <div className="absolute left-0 z-10 w-56 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg top-full">
                {/* Search Bar */}
                <div className="sticky top-0 p-2 bg-white border-b border-gray-200 rounded-t-lg">
                  <input
                    type="text"
                    placeholder="Search currency..."
                    value={currencySearch}
                    onChange={(e) => setCurrencySearch(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                {/* Currency List */}
                <div className="overflow-y-auto max-h-64">
                  {currencyOptions
                    .filter(option => 
                      option.code.toLowerCase().includes(currencySearch.toLowerCase()) ||
                      option.country.toLowerCase().includes(currencySearch.toLowerCase())
                    )
                    .map((option) => (
                      <button
                        key={option.code}
                        onClick={() => {
                          setCurrency(option.code);
                          setCurrencyDropdownOpen(false);
                          setCurrencySearch("");
                        }}
                        className={`w-full px-4 py-2.5 text-sm text-left hover:bg-gray-50 transition first:rounded-b-lg last:rounded-b-lg ${
                          currency === option.code ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">{option.code}</span>
                          <span className="text-xs text-gray-500">{option.country}</span>
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Row Count Dropdown */}
          <div className="relative" ref={rowCountDropdownRef}>
            <button 
              onClick={() => setRowCountDropdownOpen(!rowCountDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 transition bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              <span>{rowCount}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {/* Dropdown Menu */}
            {rowCountDropdownOpen && (
              <div className="absolute left-0 z-10 w-32 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg top-full">
                {rowCountOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setRowCount(option);
                      setCurrentPage(1);
                      setRowCountDropdownOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-sm text-left hover:bg-gray-50 transition first:rounded-t-lg last:rounded-b-lg ${
                      rowCount === option ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="p-6 mb-6 bg-white rounded-lg shadow-sm">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setFilter("all");
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                All
              </button>
              <button
                onClick={() => {
                  setFilter("gainers");
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === "gainers"
                    ? "bg-green-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Gainers
              </button>
              <button
                onClick={() => {
                  setFilter("losers");
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === "losers"
                    ? "bg-red-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Losers
              </button>
            </div>

            {/* Sort Dropdown */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="marketCap">Market Cap</option>
                <option value="price">Price</option>
                <option value="name">Name</option>
                <option value="change">24h Change</option>
              </select>
            </div>
          </div>
        </div>

        {/* Crypto Table */}
        <div className="overflow-hidden bg-white rounded-lg shadow-sm">
          {/* Table Header */}
          <div className="grid grid-cols-7 gap-4 px-6 py-4 text-sm font-semibold text-gray-700 border-b bg-gray-50">
            <button 
              onClick={() => handleColumnSort("name")}
              className="flex items-center text-left transition cursor-pointer hover:text-gray-900"
            >
              Asset
              {renderSortArrow("name")}
            </button>
            <button 
              onClick={() => handleColumnSort("price")}
              className="flex items-center justify-end text-right transition cursor-pointer hover:text-gray-900"
            >
              Market price
              {renderSortArrow("price")}
            </button>
            <span className="text-center">Chart</span>
            <button 
              onClick={() => handleColumnSort("change")}
              className="flex items-center justify-end text-right transition cursor-pointer hover:text-gray-900"
            >
              Change
              {renderSortArrow("change")}
            </button>
            <span className="text-right">Mk cap</span>
            <span className="text-right">Volume</span>
            <span className="text-center">Actions</span>
          </div>

          {/* Table Body */}
          <div className="divide-y">
            {dataLoading ? (
              <div className="px-6 py-12 text-center">
                <div className="inline-block w-8 h-8 mx-auto mb-4 border-t-2 border-b-2 border-blue-600 rounded-full animate-spin"></div>
                <p>Loading cryptocurrencies...</p>
              </div>
            ) : sortedData.length > 0 ? (
              paginatedData.map((crypto) => {
                const sparklineData = buildSparklineData(crypto.change);

                return (
                <div key={crypto.id} className="grid items-center grid-cols-7 gap-4 px-6 py-4 transition hover:bg-gray-50">
                  {/* Asset */}
                  <div className="flex items-center gap-3">
                    <CryptoIcon symbol={crypto.symbol} size="w-8 h-8" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{crypto.name}</div>
                      <div className="text-xs text-gray-500">{crypto.symbol}</div>
                    </div>
                  </div>
                  
                  {/* Market Price */}
                  <div className="text-sm font-medium text-right text-gray-900">
                    {typeof crypto.price === 'number' ? `${currency} ${crypto.price.toFixed(2)}` : crypto.price}
                  </div>
                  
                  {/* Chart */}
                  <div className="text-center">
                  <div style={{ width: 48, height: 32, minWidth: 0 }}>
                      <ResponsiveContainer width={48} height={32}>
                        <LineChart data={sparklineData} margin={{ top: 2, right: 0, left: 0, bottom: 2 }}>





                          <Line
                            type="natural"
                            dataKey="value"
                            stroke={crypto.change.includes("-") ? "#ef4444" : "#22c55e"}
                            strokeWidth={1.8}
                            dot={false}
                            isAnimationActive={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  
                  {/* Change */}
                  <div className="text-right">
                    <span className={`text-sm font-medium ${
                      crypto.change.includes("-") ? "text-red-600" : "text-green-600"
                    }`}>
                      {crypto.change.includes("-") ? "▼" : "▲"} {crypto.change}
                    </span>
                  </div>
                  
                  {/* Market Cap */}
                  <div className="text-sm text-right text-gray-600">
                    {crypto.marketCap || "-"}
                  </div>
                  
                  {/* Volume */}
                  <div className="text-sm text-right text-gray-600">
                    {crypto.volume || "-"}
                  </div>
                  
                  {/* Actions */}
                  <div className="text-center">
                    <button className="px-4 py-1.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition">
                      Trade
                    </button>
                  </div>
                </div>
              )})
            ) : (
              <div className="px-6 py-12 text-center text-gray-500">
                No cryptocurrencies found matching your search.
              </div>
            )}
          </div>
        </div>

        {/* Pagination */}
        {sortedData.length > 0 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={resolvedCurrentPage === 1}
              className={`px-3 py-1.5 text-sm font-medium rounded-md border transition ${
                resolvedCurrentPage === 1
                  ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
              aria-label="Go to previous page"
            >
              Previous
            </button>

            {getVisiblePages().map((page, index) =>
              page === "..." ? (
                <span key={`ellipsis-${index}`} className="px-2 text-sm text-gray-500">
                  ...
                </span>
              ) : (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`min-w-9 px-3 py-1.5 text-sm font-medium rounded-md border transition ${
                    resolvedCurrentPage === page
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  }`}
                  aria-label={`Go to page ${page}`}
                >
                  {page}
                </button>
              )
            )}

            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={resolvedCurrentPage === totalPages}
              className={`px-3 py-1.5 text-sm font-medium rounded-md border transition ${
                resolvedCurrentPage === totalPages
                  ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
              aria-label="Go to next page"
            >
              Next
            </button>
          </div>
        )}

        {/* Results Count */}
        <div className="mt-4 text-center text-gray-600">
          {((resolvedCurrentPage - 1) * itemsPerPage + (sortedData.length ? 1 : 0)).toLocaleString()}-
          {Math.min(resolvedCurrentPage * itemsPerPage, sortedData.length).toLocaleString()} of {sortedData.length.toLocaleString()} assets
        </div>

        {/* Top Movers Panel */}
        <div className="mt-8">
          <div className="p-5 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Top movers</h3>
                <p className="text-sm text-gray-500">24hr change</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevMovers}
                  disabled={!canMovePrev}
                  className={`p-2 rounded-md border transition ${
                    canMovePrev
                      ? "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                      : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                  }`}
                  aria-label="Previous movers"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <button
                  onClick={handleNextMovers}
                  disabled={!canMoveNext}
                  className={`p-2 rounded-md border transition ${
                    canMoveNext
                      ? "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                      : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                  }`}
                  aria-label="Next movers"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {visibleMovers.map((asset) => (
                <div key={asset.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-md bg-gray-50">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{asset.name}</p>
                    <p className="text-xs text-gray-500">{asset.symbol}</p>
                  </div>
                  <p className={`text-sm font-semibold ${asset.change.includes("-") ? "text-red-600" : "text-green-600"}`}>
                    {asset.change.includes("-") ? "▼" : "▲"} {asset.change}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Explore;
