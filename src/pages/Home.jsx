import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero4Image from "../assets/Hero_4.avif";
import AdvancedImage from "../assets/Advanced.avif";
import CoinbaseOnePhoneImage from "../assets/CoinbaseOnePhone.avif";
import BaseAppImage from "../assets/BaseApp.avif";
import LearnCard1Image from "../assets/Learn_Card1.webp";
import LearnCard2Image from "../assets/Learn_Card2.webp";
import LearnCard3Image from "../assets/Learn_Card3.avif";
import CryptoIcon from "../components/common/CryptoIcon";
import useApi from "../hooks/useApi.js";

function Home() {
  const [activeTab, setActiveTab] = useState("tradable");
  const [cryptoList, setCryptoList] = useState([]);
  const [loading, setLoading] = useState(true);
  const api = useApi();

  useEffect(() => {
    const loadCrypto = async () => {
      setLoading(true);
      const result = await api.fetchCrypto();
      if (result.success) {
        setCryptoList(result.data);
      }
      setLoading(false);
    };
    loadCrypto();
  }, [api]);

  const getFilteredCryptos = () => {
    if (loading) return [];
    let filtered = cryptoList;
    if (activeTab === "gainers") {
      filtered = filtered.filter(c => !c.change.includes("-")).slice(0, 6);
    } else if (activeTab === "new") {
      filtered = filtered.slice(-6); // Assume last are new
    } else {
      filtered = filtered.slice(0, 6);
    }
    return filtered;
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-8 pb-12 overflow-hidden bg-white sm:pt-12 sm:pb-20">
        <div className="px-4 mx-auto max-w-7xl sm:px-6">
          <div className="grid items-center grid-cols-1 gap-8 lg:gap-12 lg:grid-cols-2">
            {/* Left - Hero Image */}
            <div className="order-2 lg:order-1">
              <img 
                src={Hero4Image} 
                alt="Coinbase Hero" 
                className="w-full h-auto"
              />
            </div>

            {/* Right - Text and Signup */}
            <div className="order-1 lg:order-2">
              <h1 className="mb-4 text-4xl font-bold leading-tight text-gray-900 sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl">
                The future of finance is here.
              </h1>
              <p className="mb-6 text-lg text-gray-600 sm:mb-8 sm:text-xl md:text-2xl">
                Trade crypto and more on a platform you can trust.
              </p>

              <div className="flex flex-col w-full gap-3">
                <input
                  type="email"
                  placeholder="satoshi@nakamoto.com"
                  className="w-full px-4 py-3 text-base text-gray-900 placeholder-gray-500 bg-white border border-gray-300 rounded-lg sm:px-6 sm:py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center w-full px-6 py-3 text-base font-semibold text-white transition-all duration-200 bg-blue-600 rounded-lg sm:px-8 sm:py-4 hover:bg-blue-700 whitespace-nowrap"
                >
                  Sign up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crypto Listing Section */}
      <section className="py-20 bg-white">
        <div className="px-6 mx-auto max-w-7xl">
          <div className="grid items-center grid-cols-1 gap-16 lg:grid-cols-2">
            {/* Left - Text */}
            <div>
              <h2 className="mb-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
                Explore crypto like Bitcoin, Ethereum, and Dogecoin
              </h2>
              <p className="mb-8 text-xl text-gray-600">
                Simply and securely buy, sell, and manage hundreds of cryptocurrencies.
              </p>
              <Link 
                to="/explore"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-200 bg-black rounded-full hover:bg-gray-800"
              >
                See more assets
              </Link>
            </div>

            {/* Right - Dark Crypto Card */}
            <div>
              <div className="p-8 bg-gray-900 shadow-2xl rounded-3xl">
                {/* Tabs */}
                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => setActiveTab("tradable")}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                      activeTab === "tradable" ? "bg-white text-gray-900" : "bg-gray-800 text-gray-400 hover:text-white"
                    }`}
                  >
                    Tradable
                  </button>
                  <button
                    onClick={() => setActiveTab("gainers")}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                      activeTab === "gainers" ? "bg-white text-gray-900" : "bg-gray-800 text-gray-400 hover:text-white"
                    }`}
                  >
                    Top gainers
                  </button>
                  <button
                    onClick={() => setActiveTab("new")}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                      activeTab === "new" ? "bg-white text-gray-900" : "bg-gray-800 text-gray-400 hover:text-white"
                    }`}
                  >
                    New on Coinbase
                  </button>
                </div>

                {/* Crypto List */}
                <div className="space-y-4">
                  {loading ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="w-8 h-8 border-t-2 border-b-2 border-white rounded-full animate-spin"></div>
                    </div>
                  ) : getFilteredCryptos().map((crypto) => (
                    <Link
                      key={crypto.id}
                      to={`/asset/${crypto.id}`}
                      className="flex items-center justify-between p-4 transition-colors hover:bg-gray-800 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <CryptoIcon symbol={crypto.symbol} size="w-10 h-10" />
                        <div>
                          <p className="font-bold text-white">{crypto.name}</p>
                          <p className="text-sm text-gray-400">{crypto.symbol}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-white">GHS {(crypto.price * 0.15).toFixed(2)}</p>
                        <p className={`text-sm font-semibold ${crypto.change.includes("-") ? "text-red-500" : "text-green-500"}`}>
                          {crypto.change}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Visual */}
      <section className="py-16 bg-gray-100 sm:py-20">
        <div className="px-4 mx-auto max-w-7xl sm:px-6">
          <div className="grid items-center grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="overflow-hidden rounded-[2.5rem] bg-black">
              <img
                src={AdvancedImage}
                alt="Advanced trading interface"
                className="block w-full h-auto"
              />
            </div>

            <div>
              <h2 className="mb-6 text-4xl font-semibold leading-tight text-gray-900 sm:text-5xl">
                Powerful tools, designed
                <br />
                for the advanced trader.
              </h2>
              <p className="max-w-xl mb-8 text-xl leading-relaxed text-gray-600">
                Powerful analytical tools with the safety and security of Coinbase deliver the ultimate trading experience. Tap into sophisticated charting capabilities, real-time order books, and deep liquidity across hundreds of markets.
              </p>
              <Link
                to="/signup"
                className="inline-flex items-center justify-center px-8 py-4 text-2xl font-semibold text-white transition-colors duration-200 bg-black rounded-full hover:bg-gray-800"
              >
                Start trading
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Coinbase One Section */}
      <section className="py-16 bg-gray-100 sm:py-20">
        <div className="px-6 mx-auto max-w-7xl">
          <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-white border border-gray-200 rounded-full">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-600" />
                <span className="text-lg font-semibold tracking-wide text-gray-700">COINBASE ONE</span>
              </div>
              <h2 className="mb-6 text-5xl font-semibold leading-tight text-gray-900 sm:text-6xl">
                Zero trading fees,
                <br />
                more rewards.
              </h2>
              <p className="max-w-xl mb-8 text-2xl leading-relaxed text-gray-600">
                Get more out of crypto with one membership: zero trading fees, boosted rewards, priority support, and more.
              </p>
              <Link
                to="/signup"
                className="inline-flex items-center justify-center px-8 py-4 text-2xl font-semibold text-white transition-colors duration-200 bg-black rounded-full hover:bg-gray-800"
              >
                Claim free trial
              </Link>
            </div>

            <div className="rounded-[3rem] bg-gray-200 p-6 sm:p-10">
              <img
                src={CoinbaseOnePhoneImage}
                alt="Coinbase One mobile benefits"
                className="block w-full h-auto max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Base App Section */}
      <section className="py-16 bg-white sm:py-20">
        <div className="px-6 mx-auto max-w-7xl">
          <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <div className="overflow-hidden bg-gray-100 rounded-[2.5rem] p-8 sm:p-12">
                <img
                  src={BaseAppImage}
                  alt="Base App mobile interface"
                  className="block w-full h-auto max-w-sm mx-auto"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-white border border-gray-200 rounded-full shadow-sm">
                <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-black rounded-full">C</span>
                <span className="text-base font-semibold tracking-wider text-gray-800">BASE APP</span>
              </div>
              <h2 className="mb-6 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
                Countless ways to earn crypto with the Base App.
              </h2>
              <p className="max-w-xl mb-8 text-lg leading-relaxed text-gray-600 sm:text-xl">
                An everything app to trade, create, discover, and chat, all in one place.
              </p>
              <Link
                to="/explore"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-colors duration-200 bg-black rounded-full hover:bg-gray-800"
              >
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Learn Crypto Basics Section */}
      <section className="py-16 bg-white sm:py-20">
        <div className="px-6 mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-8 mb-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="mb-4 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
                New to crypto?
                <br />
                Learn some crypto basics
              </h2>
            </div>
            <div className="flex flex-col gap-6">
              <p className="max-w-md text-lg leading-relaxed text-gray-600">
                Beginner guides, practical tips, and market updates for first-timers, experienced investors, and everyone in between
              </p>
              <Link
                to="/learn"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-colors duration-200 bg-black rounded-full hover:bg-gray-800 w-fit"
              >
                Learn
              </Link>
            </div>
          </div>

          {/* Three Cards */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 - USDC */}
            <Link to="/learn" className="flex flex-col overflow-hidden transition-transform duration-200 bg-white border border-gray-100 rounded-2xl hover:shadow-lg hover:scale-105">
              <div className="overflow-hidden bg-black aspect-video">
                <img
                  src={LearnCard1Image}
                  alt="USDC: The digital dollar for the global crypto economy"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="flex flex-col flex-1 p-6">
                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  USDC: The digital dollar for the global crypto economy
                </h3>
                <p className="text-base leading-relaxed text-gray-600">
                  Coinbase believes crypto will be part of the solution for creating an open financial system that is both more efficient and more equitable. We co-founded the Centre Consortium in 2018 to invest in the buil...
                </p>
              </div>
            </Link>

            {/* Card 2 - Bank Account */}
            <Link to="/learn" className="flex flex-col overflow-hidden transition-transform duration-200 bg-white border border-gray-100 rounded-2xl hover:shadow-lg hover:scale-105">
              <div className="overflow-hidden bg-blue-600 aspect-video">
                <img
                  src={LearnCard2Image}
                  alt="Can crypto really replace your bank account?"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="flex flex-col flex-1 p-6">
                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  Can crypto really replace your bank account?
                </h3>
                <p className="text-base leading-relaxed text-gray-600">
                  If you're a big enough fan of crypto, you've probably heard the phrase "be your own bank" or the term "bankless" — the idea being that crypto can offer more control over your financial future than...
                </p>
              </div>
            </Link>

            {/* Card 3 - Best Time to Invest */}
            <Link to="/learn" className="flex flex-col overflow-hidden transition-transform duration-200 bg-white border border-gray-100 rounded-2xl hover:shadow-lg hover:scale-105">
              <div className="overflow-hidden bg-gray-300 aspect-video">
                <img
                  src={LearnCard3Image}
                  alt="When is the best time to invest in crypto?"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="flex flex-col flex-1 p-6">
                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  When is the best time to invest in crypto?
                </h3>
                <p className="text-base leading-relaxed text-gray-600">
                  Cryptocurrencies like Bitcoin can experience daily (or even hourly) price volatility. As with any kind of investment, volatility may cause uncertainty, fear of missing out, or fear of participating at all. When...
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Take Control Portfolio CTA */}
      <section className="py-20 overflow-hidden bg-white lg:py-28">
        <div className="px-6 mx-auto max-w-7xl">
          <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <h2 className="mb-6 text-5xl font-bold leading-tight text-gray-900 sm:text-6xl lg:text-7xl">
                Take control
                <br />
                of your money
              </h2>
              <p className="mb-8 text-xl leading-relaxed text-gray-700 sm:text-2xl">
                Start your portfolio today and discover crypto
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <input
                  type="email"
                  placeholder="satoshi@nakamoto.com"
                  className="flex-1 px-6 py-4 text-lg text-gray-900 placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-200 bg-blue-600 rounded-lg hover:bg-blue-700 hover:shadow-lg whitespace-nowrap"
                >
                  Sign up
                </Link>
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <div className="relative flex items-center justify-center">
                <img
                  src={LearnCard2Image}
                  alt="Cryptocurrency portfolio visualization"
                  className="object-contain w-full h-auto max-w-lg mx-auto"
                />
              </div>
            </div>
          </div>

          <div className="pt-8 mt-12 border-t border-gray-100">
            <p className="mb-3 text-sm leading-relaxed text-gray-600">
              DEX trading is offered by Coinbase Bermuda Technologies Ltd.
            </p>
            <p className="text-sm leading-relaxed text-gray-600">
              Products and features may not be available in all regions. Information is for or informational purposes only, and is not (i) an offer, or solicitation of an offer, to invest in, or to buy or sell, any interests or shares, or to participate in any investment or trading strategy or (ii) intended to provide accounting, legal, or tax advice, or investment recommendations. Trading cryptocurrency comes with risk.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
