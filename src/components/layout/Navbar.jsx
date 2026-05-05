import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth.jsx";
import {
  HiArrowsRightLeft,
  HiBriefcase,
  HiBuildingOffice2,
  HiBuildingStorefront,
  HiChartBarSquare,
  HiCircleStack,
  HiCodeBracket,
  HiCreditCard,
  HiCube,
  HiCurrencyDollar,
  HiDocumentText,
  HiInformationCircle,
  HiLifebuoy,
  HiLockClosed,
  HiShieldCheck,
  HiSparkles,
  HiQuestionMarkCircle,
} from "react-icons/hi2";
// import cryptoData from "../../data/cryptoData";
import { cryptoData } from "../../data/cryptoData.js";
import CryptoIcon from "../common/CryptoIcon";


import DropdownIndividualsImage from "../../assets/Dropdown_Individuals_v3.png";
import DropdownBusinessImage from "../../assets/Dropdown_Business.png";
import DropdownInstitutionsImage from "../../assets/Dropdown_Institutions.png";
import DropdownDevelopersImage from "../../assets/Dropdown_Developers.jpg";
import DropdownCompanyImage from "../../assets/Dropdown_Company.png";

function MenuIcon({ name, className = "w-4 h-4" }) {
  const iconMap = {
    buySell: HiArrowsRightLeft,
    chart: HiChartBarSquare,
    earn: HiCurrencyDollar,
    crown: HiSparkles,
    card: HiCreditCard,
    briefcase: HiBriefcase,
    wallet: HiCircleStack,
    storefront: HiBuildingStorefront,
    building: HiBuildingOffice2,
    support: HiLifebuoy,
    lock: HiLockClosed,
    code: HiCodeBracket,
    coin: HiCircleStack,
    cube: HiCube,
    info: HiInformationCircle,
    document: HiDocumentText,
    shield: HiShieldCheck,
  };

  const IconComponent = iconMap[name] || HiQuestionMarkCircle;
  return <IconComponent className={className} aria-hidden="true" />;
}

function IconBadge({ icon }) {
  return (
    <span className="inline-flex items-center justify-center w-8 h-8 text-gray-600 bg-gray-100 rounded-md">
      <MenuIcon name={icon} />
    </span>
  );
}

// Auth Buttons Component
function AuthButtons({ mobile = false, onClose = () => {} }) {
  const { isAuthenticated, signOut } = useAuth();

  if (isAuthenticated) {
    return mobile ? (
      <>
        <Link
          to="/explore"
          className="flex items-center justify-center mx-3 px-4 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
          onClick={onClose}
        >
          Explore
        </Link>
        <button
          onClick={() => {
            signOut();
            onClose();
            window.location.href = '/';
          }}
          className="flex items-center justify-center mx-3 px-4 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
        >
          Sign Out
        </button>

      </>
    ) : (
      <>
        <Link
          to="/explore"
          className="items-center justify-center hidden px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-200 rounded-lg md:inline-flex hover:bg-gray-50 hover:text-gray-900"
        >
          Explore
        </Link>
        <button
          onClick={() => {
            signOut();
            window.location.href = '/';
          }}
          className="inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-white transition-all duration-200 bg-blue-600 rounded-lg hover:bg-blue-700 hover:shadow-lg hover:scale-105"
        >
          Sign Out
        </button>

      </>
    );
  }

  return mobile ? (
    <>
      <Link
        to="/signin"
        className="flex items-center justify-center mx-3 px-4 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
        onClick={onClose}
      >
        Sign In
      </Link>
      <Link
        to="/signup"
        className="flex items-center justify-center mx-3 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 hover:shadow-lg"
        onClick={onClose}
      >
        Sign Up
      </Link>
    </>
  ) : (
    <>
      <Link
        to="/signin"
        className="items-center justify-center hidden px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-200 rounded-lg md:inline-flex hover:bg-gray-50 hover:text-gray-900"
      >
        Sign in
      </Link>
      <Link
        to="/signup"
        className="inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-white transition-all duration-200 bg-blue-600 rounded-lg hover:bg-blue-700 hover:shadow-lg hover:scale-105"
      >
        Sign up
      </Link>
    </>
  );
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [languageSearchQuery, setLanguageSearchQuery] = useState("");
  const [activeSearchTab, setActiveSearchTab] = useState("top");
  const searchRef = useRef(null);
  const languageRef = useRef(null);
  const dropdownRefs = useRef({});

  // Organize crypto data by categories
  const searchTabs = {
    top: cryptoData.slice(0, 8),
    crypto: cryptoData.filter(c => ['bitcoin', 'ethereum', 'bnb', 'solana', 'cardano'].includes(c.id)),
    stocks: cryptoData.filter(c => ['tether', 'uniswap', 'chainlink'].includes(c.id)),
    predictions: cryptoData.filter(c => ['avalanche', 'polkadot', 'polygon'].includes(c.id)),
    perpetual: cryptoData.filter(c => ['ripple', 'litecoin', 'shiba-inu'].includes(c.id)),
    future: cryptoData.filter(c => ['dogecoin', 'pepe', 'internet-computer'].includes(c.id))
  };


  // Close search when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
      if (languageRef.current && !languageRef.current.contains(event.target)) {
        setIsLanguageOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="px-4 mx-auto max-w-7xl lg:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0 group">
            <span className="text-4xl font-black text-blue-600 tracking-[-0.25rem] font-['Arial_Black'] [-webkit-text-stroke:1px]">
              C
            </span>
          </Link>

          {/* Desktop Navigation - Centered Menu Items */}
          <div className="items-center justify-center flex-1 hidden mx-8 lg:flex lg:space-x-1">
            <Link to="/explore" className="px-3 py-2 text-sm font-medium text-gray-700 transition-all duration-200 rounded-lg hover:bg-gray-50 hover:text-gray-900">
              Cryptocurrencies
            </Link>
            
            {/* Individuals Dropdown */}
            <div 
              className="relative"
              key="individuals"
              ref={(el) => dropdownRefs.current['individuals'] = el}
              onMouseEnter={() => setOpenDropdown('individuals')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className="px-3 py-2 text-sm font-medium text-gray-700 transition-all duration-200 rounded-lg hover:bg-gray-50 hover:text-gray-900"
              >
                Individuals
              </button>
              {openDropdown === 'individuals' && (
                <div className="absolute left-1/2 mt-2 w-[72vw] min-w-215 max-w-6xl -translate-x-1/2 bg-white border border-gray-100 shadow-xl rounded-xl p-5 z-50">
                  <div className="grid grid-cols-[1fr_270px] gap-6">
                    <div className="grid grid-cols-2 gap-2 pl-3 pr-4 border-r border-gray-100">
                      <Link to="/explore" className="flex items-start gap-3 py-3 pl-4 pr-3 rounded-lg hover:bg-gray-50">
                        <IconBadge icon="buySell" />
                        <div>
                          <p className="text-sm font-semibold text-gray-900">Buy and sell</p>
                          <p className="text-xs text-gray-500">Buy, sell, and use crypto</p>
                        </div>
                      </Link>

                      <Link to="/explore" className="flex items-start gap-3 py-3 pl-4 pr-3 rounded-lg hover:bg-gray-50">
                        <IconBadge icon="chart" />
                        <div>
                          <p className="text-sm font-semibold text-gray-900">Advanced</p>
                          <p className="text-xs text-gray-500">Professional-grade trading tools</p>
                        </div>
                      </Link>

                      <Link to="/learn" className="flex items-start gap-3 py-3 pl-4 pr-3 rounded-lg hover:bg-gray-50">
                        <IconBadge icon="earn" />
                        <div>
                          <p className="text-sm font-semibold text-gray-900">Earn</p>
                          <p className="text-xs text-gray-500">Stake your crypto and earn rewards</p>
                        </div>
                      </Link>

                      <Link to="/signup" className="flex items-start gap-3 py-3 pl-4 pr-3 rounded-lg hover:bg-gray-50">
                        <IconBadge icon="crown" />
                        <div>
                          <p className="text-sm font-semibold text-gray-900">Premium Membership</p>
                          <p className="text-xs text-gray-500">Get zero trading fees and more</p>
                        </div>
                      </Link>

                      <Link to="/signup" className="flex items-start gap-3 py-3 pl-4 pr-3 rounded-lg hover:bg-gray-50">
                        <IconBadge icon="card" />
                        <div>
                          <p className="text-sm font-semibold text-gray-900">Rewards Card</p>
                          <p className="text-xs text-gray-500">Earn crypto back on every purchase</p>
                        </div>
                      </Link>
                    </div>

                    <div className="flex">
                      <Link to="/learn" className="block w-full p-1 transition-colors group rounded-xl hover:bg-gray-50">
                        <img
                          src={DropdownIndividualsImage}
                          alt="System Update 2025"
                          className="object-cover w-full h-auto max-w-42.5 mb-4 rounded-2xl mx-auto"
                        />
                        <p className="mb-1 text-[1.7rem] font-semibold leading-tight text-gray-900">System Update 2025</p>
                        <p className="mb-2 text-lg leading-snug text-gray-500">The next chapter of Coinbase. Live on X 12/17.</p>
                        <span className="text-lg font-semibold text-gray-900 group-hover:underline">Learn more</span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Businesses Dropdown */}
            <div 
              className="relative"
              key="businesses"
              ref={(el) => dropdownRefs.current['businesses'] = el}
              onMouseEnter={() => setOpenDropdown('businesses')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className="px-3 py-2 text-sm font-medium text-gray-700 transition-all duration-200 rounded-lg hover:bg-gray-50 hover:text-gray-900"
              >
                Businesses
              </button>
              {openDropdown === 'businesses' && (
                <div className="absolute left-1/2 mt-2 w-[72vw] min-w-215 max-w-6xl -translate-x-1/2 bg-white border border-gray-100 shadow-xl rounded-xl p-5 z-50">
                  <div className="grid grid-cols-[1fr_270px] gap-6">
                    <div className="grid grid-cols-2 gap-2 pr-4 border-r border-gray-100">
                    <Link to="/explore" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-indigo-700 bg-indigo-100" icon="briefcase" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Business Solutions</p>
                        <p className="text-xs text-gray-500">Crypto trading and payments for startups and SMBs</p>
                      </div>
                    </Link>

                    <Link to="/explore" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-emerald-700 bg-emerald-100" icon="wallet" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Payment Solutions</p>
                        <p className="text-xs text-gray-500">Accept crypto payments for your business</p>
                      </div>
                    </Link>

                    <Link to="/explore" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-blue-700 bg-blue-100" icon="storefront" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Commerce Integration</p>
                        <p className="text-xs text-gray-500">Start accepting payments online</p>
                      </div>
                    </Link>

                    <Link to="/explore" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-violet-700 bg-violet-100" icon="building" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Enterprise Support</p>
                        <p className="text-xs text-gray-500">Dedicated team for your business</p>
                      </div>
                    </Link>

                    <Link to="/explore" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-amber-700 bg-amber-100" icon="support" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Consulting Services</p>
                        <p className="text-xs text-gray-500">Expert guidance for integrations</p>
                      </div>
                    </Link>
                    </div>

                    <div className="flex">
                      <Link to="/explore" className="block w-full p-1 transition-colors group rounded-xl hover:bg-gray-50">
                        <img
                          src={DropdownBusinessImage}
                          alt="Commerce Payments Protocol"
                          className="object-cover w-full h-auto max-w-42.5 mb-4 rounded-2xl mx-auto"
                        />
                        <p className="mb-1 text-3xl font-semibold leading-tight text-gray-900">Commerce Payments Protocol</p>
                        <p className="mb-2 text-lg leading-snug text-gray-500">A new standard for onchain payments.</p>
                        <span className="text-lg font-semibold text-gray-900 group-hover:underline">Go to Payments</span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Institutions Dropdown */}
            <div 
              className="relative"
              key="institutions"
              ref={(el) => dropdownRefs.current['institutions'] = el}
              onMouseEnter={() => setOpenDropdown('institutions')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className="px-3 py-2 text-sm font-medium text-gray-700 transition-all duration-200 rounded-lg hover:bg-gray-50 hover:text-gray-900"
              >
                Institutions
              </button>
              {openDropdown === 'institutions' && (
                <div className="absolute left-1/2 mt-2 w-[72vw] min-w-215 max-w-6xl -translate-x-1/2 bg-white border border-gray-100 shadow-xl rounded-xl p-5 z-50">
                  <div className="grid grid-cols-[1fr_270px] gap-6">
                    <div className="grid grid-cols-2 gap-2 pr-4 border-r border-gray-100">
                    <Link to="/explore" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-blue-700 bg-blue-100" icon="chart" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Prime Brokerage</p>
                        <p className="text-xs text-gray-500">Professional trading and financing services</p>
                      </div>
                    </Link>

                    <Link to="/explore" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-violet-700 bg-violet-100" icon="lock" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Custody Services</p>
                        <p className="text-xs text-gray-500">Secure storage of digital assets</p>
                      </div>
                    </Link>

                    <Link to="/explore" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-emerald-700 bg-emerald-100" icon="coin" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Staking Solutions</p>
                        <p className="text-xs text-gray-500">Explore staking opportunities</p>
                      </div>
                    </Link>

                    <Link to="/explore" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-indigo-700 bg-indigo-100" icon="chart" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Trading Platforms</p>
                        <p className="text-xs text-gray-500">Spot and derivatives trading</p>
                      </div>
                    </Link>

                    <Link to="/explore" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-orange-700 bg-orange-100" icon="code" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">API Access</p>
                        <p className="text-xs text-gray-500">Advanced API for enterprises</p>
                      </div>
                    </Link>
                    </div>

                    <div className="flex">
                      <Link to="/explore" className="block w-full p-1 transition-colors group rounded-xl hover:bg-gray-50">
                        <img
                          src={DropdownInstitutionsImage}
                          alt="Institutional Solutions"
                          className="object-cover w-full h-auto max-w-42.5 mb-4 rounded-2xl mx-auto"
                        />
                        <p className="mb-1 text-3xl font-semibold leading-tight text-gray-900">Institutional Solutions</p>
                        <p className="mb-2 text-lg leading-snug text-gray-500">Secure custody and trading infrastructure at scale.</p>
                        <span className="text-lg font-semibold text-gray-900 group-hover:underline">Explore institutions</span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Developers Dropdown */}
            <div 
              className="relative"
              key="developers"
              ref={(el) => dropdownRefs.current['developers'] = el}
              onMouseEnter={() => setOpenDropdown('developers')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className="px-3 py-2 text-sm font-medium text-gray-700 transition-all duration-200 rounded-lg hover:bg-gray-50 hover:text-gray-900"
              >
                Developers
              </button>
              {openDropdown === 'developers' && (
                <div className="absolute left-1/2 mt-2 w-[72vw] min-w-215 max-w-6xl -translate-x-1/2 bg-white border border-gray-100 shadow-xl rounded-xl p-5 z-50">
                  <div className="grid grid-cols-[1fr_270px] gap-6">
                    <div className="grid grid-cols-2 gap-2 pr-4 border-r border-gray-100">
                    <Link to="/explore" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-emerald-700 bg-emerald-100" icon="storefront" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Payment APIs</p>
                        <p className="text-xs text-gray-500">Fast and secure crypto payment integration</p>
                      </div>
                    </Link>

                    <Link to="/explore" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-blue-700 bg-blue-100" icon="chart" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Trading APIs</p>
                        <p className="text-xs text-gray-500">Launch crypto trading for your users</p>
                      </div>
                    </Link>

                    <Link to="/learn" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-orange-700 bg-orange-100" icon="wallet" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Wallet Solutions</p>
                        <p className="text-xs text-gray-500">Deploy customizable wallets</p>
                      </div>
                    </Link>

                    <Link to="/learn" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-violet-700 bg-violet-100" icon="cube" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Stablecoin SDK</p>
                        <p className="text-xs text-gray-500">Access USDC and stablecoins</p>
                      </div>
                    </Link>

                    <Link to="/learn" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-indigo-700 bg-indigo-100" icon="support" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Developer Support</p>
                        <p className="text-xs text-gray-500">Documentation and expert assistance</p>
                      </div>
                    </Link>
                    </div>

                    <div className="flex">
                      <Link to="/learn" className="block w-full p-1 transition-colors group rounded-xl hover:bg-gray-50">
                        <img
                          src={DropdownDevelopersImage}
                          alt="World class crypto infrastructure"
                          className="object-cover w-full h-auto max-w-42.5 mb-4 rounded-2xl mx-auto"
                        />
                        <p className="mb-1 text-3xl font-semibold leading-tight text-gray-900">World class crypto infrastructure.</p>
                        <p className="mb-2 text-lg leading-snug text-gray-500">Discover Coinbase's complete crypto-as-a-service platform.</p>
                        <span className="text-lg font-semibold text-gray-900 group-hover:underline">Learn more</span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Company Dropdown */}
            <div 
              className="relative"
              key="company-menu"
              ref={(el) => dropdownRefs.current['company'] = el}

              onMouseEnter={() => setOpenDropdown('company')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className="px-3 py-2 text-sm font-medium text-gray-700 transition-all duration-200 rounded-lg hover:bg-gray-50 hover:text-gray-900"
              >
                Company
              </button>
              {openDropdown === 'company' && (
                <div className="absolute left-1/2 mt-2 w-[72vw] min-w-215 max-w-6xl -translate-x-1/2 bg-white border border-gray-100 shadow-xl rounded-xl p-5 z-50">
                  <div className="grid grid-cols-[1fr_270px] gap-6">
                    <div className="grid grid-cols-2 gap-2 pr-4 border-r border-gray-100">
                    <Link to="/" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-blue-700 bg-blue-100" icon="info" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">About Coinbase</p>
                        <p className="text-xs text-gray-500">Powering the crypto economy</p>
                      </div>
                    </Link>

                    <Link to="/" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-indigo-700 bg-indigo-100" icon="briefcase" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Careers</p>
                        <p className="text-xs text-gray-500">Join our team</p>
                      </div>
                    </Link>

                    <Link to="/learn" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-emerald-700 bg-emerald-100" icon="support" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Help Center</p>
                        <p className="text-xs text-gray-500">Get support and answers</p>
                      </div>
                    </Link>

                    <Link to="/" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-amber-700 bg-amber-100" icon="document" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Blog & News</p>
                        <p className="text-xs text-gray-500">Latest updates and insights</p>
                      </div>
                    </Link>

                    <Link to="/" className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                      <IconBadge toneClass="text-red-700 bg-red-100" icon="shield" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Security</p>
                        <p className="text-xs text-gray-500">Safe and secure platform</p>
                      </div>
                    </Link>
                    </div>

                    <div className="flex">
                      <Link to="/" className="block w-full p-1 transition-colors group rounded-xl hover:bg-gray-50">
                        <img
                          src={DropdownCompanyImage}
                          alt="Learn all about Coinbase"
                          className="object-cover w-full h-auto max-w-42.5 mb-4 rounded-2xl mx-auto"
                        />
                        <p className="mb-1 text-3xl font-semibold leading-tight text-gray-900">Learn all about Coinbase:</p>
                        <p className="mb-2 text-lg leading-snug text-gray-500">We're building the open financial system.</p>
                        <span className="text-lg font-semibold text-gray-900 group-hover:underline">Create your account</span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Side - Search, SignIn, SignUp, Menu */}
          <div className="flex items-center space-x-2 lg:space-x-3">
            {/* Search Button with Gray Circle */}
            <div className="relative" ref={searchRef}>
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="flex items-center justify-center w-10 h-10 transition-colors bg-gray-100 rounded-full hover:bg-gray-200"
                aria-label="Search"
              >
                <svg 
                  className="w-5 h-5 text-gray-700" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              
              {/* Search Dropdown with Tabs */}
              {isSearchOpen && (
                <div className="absolute right-0 mt-2 overflow-hidden bg-white border border-gray-100 shadow-xl w-96 rounded-xl">
                  {/* Tabs */}
                  <div className="flex gap-1 p-2 border-b border-gray-100 bg-gray-50">
                    {['top', 'crypto', 'stocks', 'predictions', 'perpetual', 'future'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveSearchTab(tab)}
                        className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                          activeSearchTab === tab
                            ? 'bg-white text-blue-600 shadow-sm'
                            : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                        }`}
                      >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                      </button>
                    ))}
                  </div>

                  {/* Crypto List */}
                  <div className="py-2 overflow-y-auto max-h-96">
                    {searchTabs[activeSearchTab].map((crypto) => (
                      <Link
                        key={crypto.id}
                        to={`/asset/${crypto.id}`}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                        onClick={() => {
                          setIsSearchOpen(false);
                        }}
                      >
                        <CryptoIcon symbol={crypto.symbol} size="w-8 h-8" />
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-900">{crypto.name}</p>
                          <p className="text-xs text-gray-500">{crypto.symbol}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-gray-900">${crypto.price.toLocaleString()}</p>
                          <p className={`text-xs font-medium ${crypto.change.includes("-") ? "text-red-500" : "text-green-500"}`}>
                            {crypto.change}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* View All Link */}
                  <Link
                    to="/explore"
                    className="block px-4 py-2.5 text-sm font-medium text-center text-blue-600 hover:bg-gray-50 border-t"
                    onClick={() => {
                      setIsSearchOpen(false);
                    }}
                  >
                    View all cryptocurrencies
                  </Link>
                </div>
              )}
            </div>

            {/* Language/Region Button - Hidden on Mobile */}
            <div 
              className="relative hidden lg:block" 
              ref={languageRef}
              onMouseEnter={() => setIsLanguageOpen(true)}
              onMouseLeave={() => setIsLanguageOpen(false)}
            >
              <button
                className="flex items-center justify-center w-10 h-10 transition-colors bg-gray-100 rounded-full hover:bg-gray-200"
                aria-label="Language and region"
              >
                <svg 
                  className="w-5 h-5 text-gray-700" 
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </button>

              {/* Language Dropdown */}
              {isLanguageOpen && (
                <div className="absolute right-0 z-50 py-3 mt-0 bg-white border border-gray-100 rounded-lg shadow-xl w-80">
                  {/* Header */}
                  <div className="px-4 pb-3 border-b">
                    <h3 className="mb-3 text-sm font-semibold text-gray-900">Language and region</h3>
                    <input
                      type="text"
                      placeholder="Search languages and regions..."
                      value={languageSearchQuery}
                      onChange={(e) => setLanguageSearchQuery(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Languages with Regions Below */}
                  <div className="px-4 py-3 space-y-4">
                    {/* English and its regions */}
                    <div>
                      <button className="flex items-center justify-between w-full px-3 py-2 mb-2 text-sm font-medium text-left text-gray-900 rounded hover:bg-gray-50">
                        English
                        <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                        </svg>
                      </button>
                      <div className="ml-4 space-y-1">
                        <button className="flex items-center justify-between w-full px-3 py-2 text-sm font-medium text-left text-gray-700 rounded hover:bg-gray-50">
                          United States
                          <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                          </svg>
                        </button>
                        <button className="w-full px-3 py-2 text-sm text-left text-gray-600 rounded hover:bg-gray-50">Canada</button>
                        <button className="w-full px-3 py-2 text-sm text-left text-gray-600 rounded hover:bg-gray-50">United Kingdom</button>
                        <button className="w-full px-3 py-2 text-sm text-left text-gray-600 rounded hover:bg-gray-50">European Union</button>
                        <button className="w-full px-3 py-2 text-sm text-left text-gray-600 rounded hover:bg-gray-50">Australia</button>
                        <button className="w-full px-3 py-2 text-sm text-left text-gray-600 rounded hover:bg-gray-50">Singapore</button>
                      </div>
                    </div>

                    {/* Español */}
                    <div>
                      <button className="w-full px-3 py-2 mb-2 text-sm font-medium text-left text-gray-600 rounded hover:bg-gray-50">
                        Español
                      </button>
                    </div>

                    {/* Français */}
                    <div>
                      <button className="w-full px-3 py-2 mb-2 text-sm font-medium text-left text-gray-600 rounded hover:bg-gray-50">
                        Français
                      </button>
                    </div>

                    {/* Deutsch */}
                    <div>
                      <button className="w-full px-3 py-2 mb-2 text-sm font-medium text-left text-gray-600 rounded hover:bg-gray-50">
                        Deutsch
                      </button>
                    </div>

                    {/* 日本語 */}
                    <div>
                      <button className="w-full px-3 py-2 text-sm font-medium text-left text-gray-600 rounded hover:bg-gray-50">
                        日本語
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Auth Buttons - Desktop */}
            <AuthButtons />

            {/* Mobile/Tablet Menu Button with Gray Circle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center justify-center w-10 h-10 transition-colors bg-gray-100 rounded-full lg:hidden hover:bg-gray-200"
              aria-label="Toggle menu"
            >
              <svg
                className="w-5 h-5 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="py-4 bg-white border-t border-gray-100 lg:hidden">
            <div className="flex flex-col space-y-1">
              <Link
                to="/explore"
                className="px-3 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Prices
              </Link>
              <Link
                to="/learn"
                className="px-3 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Learn
              </Link>
              <Link
                to="/explore"
                className="px-3 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Individuals
              </Link>
              <Link
                to="/explore"
                className="px-3 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Businesses
              </Link>
              <Link
                to="/explore"
                className="px-3 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Institutions
              </Link>
              <Link
                to="/explore"
                className="px-3 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Developers
              </Link>
              <Link
                to="/"
                className="px-3 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Company
              </Link>
              
              {/* Mobile Auth Section */}
              <div className="pt-4 mt-2 space-y-2 border-t border-gray-100">
                <AuthButtons mobile onClose={() => setIsMenuOpen(false)} />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
