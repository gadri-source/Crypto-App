import { Link } from "react-router-dom";
import Disclaimer from "../common/Disclaimer";

const navGroups = [
  {
    title: "Cryptocurrencies",
    links: [
      { label: "Explore Markets", to: "/explore" },
      { label: "Asset Details", to: "/asset/bitcoin" },
    ],
  },
  {
    title: "Individuals",
    links: [
      { label: "Buy and sell", to: "/explore" },
      { label: "Advanced", to: "/explore" },
      { label: "Earn", to: "/learn" },
      { label: "Premium Membership", to: "/signup" },
      { label: "Rewards Card", to: "/signup" },
    ],
  },
  {
    title: "Businesses",
    links: [
      { label: "Business Solutions", to: "/explore" },
      { label: "Payment Solutions", to: "/explore" },
      { label: "Commerce Integration", to: "/explore" },
      { label: "Enterprise Support", to: "/explore" },
      { label: "Consulting Services", to: "/explore" },
    ],
  },
  {
    title: "Institutions",
    links: [
      { label: "Prime Brokerage", to: "/explore" },
      { label: "Custody Services", to: "/explore" },
      { label: "Staking Solutions", to: "/explore" },
      { label: "Trading Platforms", to: "/explore" },
      { label: "API Access", to: "/explore" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Payment APIs", to: "/explore" },
      { label: "Trading APIs", to: "/explore" },
      { label: "Wallet Solutions", to: "/learn" },
      { label: "Stablecoin SDK", to: "/learn" },
      { label: "Developer Support", to: "/learn" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Coinbase", to: "/" },
      { label: "Careers", to: "/" },
      { label: "Help Center", to: "/learn" },
      { label: "Blog & News", to: "/" },
      { label: "Security", to: "/" },
    ],
  },
];

const legacyFooterGroups = [
  {
    title: "About Us",
    links: [
      { label: "About", to: "/" },
      { label: "Careers", to: "/" },
      { label: "Blog", to: "/" },
      { label: "Security", to: "/" },
    ],
  },

  {
    title: "Learn",
    links: [
      { label: "Explore", to: "/explore" },
      { label: "Market statistics", to: "/" },
      { label: "Crypto basics", to: "/learn" },
      { label: "Tips & tutorials", to: "/learn" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help center", to: "/" },
      { label: "Contact us", to: "/" },
      { label: "Create account", to: "/signup" },
      { label: "Supported crypto", to: "/" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Buy & sell", to: "/" },
      { label: "Earn free crypto", to: "/learn" },
      { label: "Base App", to: "/explore" },
      { label: "Debit Card", to: "/" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", to: "/" },
      { label: "Cookie policy", to: "/" },
      { label: "Terms", to: "/" },
      { label: "Asset disclosures", to: "/" },
    ],
  },
];

function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      {/* Logo Section */}
      <div className="px-4 pt-12 pb-8 mx-auto max-w-7xl lg:px-6">
        <Link to="/" className="inline-flex items-center gap-2 group">
          <span className="text-4xl font-black text-blue-600 tracking-[-0.25rem] font-['Arial_Black'] [-webkit-text-stroke:1px]">
            C
          </span>
        </Link>
      </div>

      {/* Top Section */}
      <div className="px-4 pb-12 mx-auto max-w-7xl lg:px-6">
        <div className="grid grid-cols-1 gap-8 text-left sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
{[...navGroups, ...legacyFooterGroups].map((group, index) => (
              <div key={`${group.title}-${index}`}>

                <h4 className="mb-4 font-semibold text-gray-900">{group.title}</h4>
                <ul className="space-y-2.5">
                  {group.links.map((item) => (
                    <li key={`${group.title}-${item.label}`}>
                      <Link to={item.to} className="text-sm text-gray-600 transition-colors hover:text-blue-600">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      
      {/* Bottom Section */}
      <div className="border-t border-gray-100">
        <div className="px-4 py-8 mx-auto max-w-7xl lg:px-6">
          <div className="flex flex-col items-start justify-start gap-6 lg:flex-row">
            {/* Social Links */}
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-500 transition-colors hover:text-blue-600" aria-label="X (Twitter)">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-500 transition-colors hover:text-blue-600" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-500 transition-colors hover:text-blue-600" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-500 transition-colors hover:text-blue-600" aria-label="TikTok">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                </svg>
              </a>
            </div>

            {/* Copyright and Legal */}
            <div className="flex flex-col items-start gap-4 lg:flex-row">
              <p className="text-sm text-gray-500">© 2026 Crypto Demo</p>
              <Disclaimer />
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <Link to="/" className="text-gray-500 transition-colors hover:text-blue-600">Privacy</Link>
                <Link to="/" className="text-gray-500 transition-colors hover:text-blue-600">Terms & Conditions</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
