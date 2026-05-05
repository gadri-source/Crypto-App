import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useAuth } from '../hooks/useAuth.jsx';
import useApi from '../hooks/useApi.js';
import CryptoIcon from '../components/common/CryptoIcon';


function Profile() {
  const { user, signOut, loading: authLoading } = useAuth();
  const { fetchPortfolio, loading: apiLoading } = useApi();
  const [portfolio, setPortfolio] = useState(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPortfolio = async () => {
      const result = await fetchPortfolio();
      if (result.success) {
        setPortfolio(result.data);
      }
      setLoading(false);
    };
    loadPortfolio();
  }, [fetchPortfolio]);


  const handleLogout = () => {
    signOut();
    navigate('/');
  };


  if (loading || authLoading || apiLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-12 h-12 border-t-2 border-b-2 border-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-6xl px-4 py-12 mx-auto">
        <div className="mb-8">
          <Link to="/explore" className="inline-flex items-center mb-6 text-blue-600 hover:text-blue-700">
            ← Back to Explore
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* User Info */}
          <div className="lg:col-span-1">
            <div className="p-8 bg-white border shadow-sm rounded-2xl">
              <div className="flex items-center mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face" 
                  alt="Profile avatar"
                  className="object-cover w-20 h-20 rounded-full ring-2 ring-gray-200"
                />

                <div className="ml-4">
                  <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
                  <p className="text-gray-600">{user?.email}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full px-6 py-3 font-semibold text-white transition-colors bg-red-600 rounded-xl hover:bg-red-700"
              >
                Sign Out
              </button>
            </div>
          </div>

          {/* Portfolio */}
          <div className="lg:col-span-2">
            <div className="p-8 mb-6 bg-white border shadow-sm rounded-2xl">
              <h3 className="mb-4 text-xl font-bold text-gray-900">Portfolio</h3>
              {portfolio ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 p-6 text-center bg-gray-50 rounded-xl">
                    <div>
                      <p className="text-sm text-gray-600">Total Value</p>
                      <p className="text-2xl font-bold text-gray-900">${portfolio.totalValue?.toLocaleString() || '0'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Gain</p>
                      <p className={`text-2xl font-bold ${portfolio.totalGain > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {portfolio.totalGain > 0 ? '+' : ''}${portfolio.totalGain?.toLocaleString() || '0'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Holdings</p>
                      <p className="text-2xl font-bold text-gray-900">{portfolio.holdings?.length || 0}</p>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Asset</th>
                          <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Amount</th>
                          <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Avg Price</th>
                          <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Current Value</th>
                          <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">P&L</th>
                          <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {portfolio.holdings?.map((holding, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <CryptoIcon symbol={holding.cryptoId.toUpperCase()} size="w-8 h-8" />
                                <div className="ml-3">
                                  <div className="text-sm font-medium text-gray-900 capitalize">{holding.cryptoId}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{holding.amount}</td>
                            <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">${holding.avgBuyPrice?.toLocaleString()}</td>
                            <td className="px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap">${(holding.amount * 65000).toLocaleString()}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="inline-flex px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">
                                +12.5%
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm font-medium text-right whitespace-nowrap">
                              <button className="text-blue-600 hover:text-blue-900">Trade</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Recent Trades */}
                  <div className="p-6 mt-8 border rounded-xl bg-blue-50">
                    <h4 className="mb-4 text-lg font-semibold text-gray-900">Recent Activity</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between py-3 border-b border-blue-100">
                        <div className="flex items-center">
                          <CryptoIcon symbol="BTC" size="w-8 h-8" />
                          <div>
                            <div className="font-medium">Bought 0.05 BTC</div>
                            <div className="text-sm text-gray-500">2 hours ago</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-green-600">+$3,250</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between py-3 border-b border-blue-100">
                        <div className="flex items-center">
                          <CryptoIcon symbol="ETH" size="w-8 h-8" />
                          <div>
                            <div className="font-medium">Sold 1.2 ETH</div>
                            <div className="text-sm text-gray-500">1 day ago</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-red-600">-$2,800</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center text-gray-500">
                  No portfolio data yet. Start trading to see your holdings.
                </div>
              )}
            </div>

            {/* Security Section */}
            <div className="p-6 mt-6 bg-white border shadow-sm rounded-2xl">
              <h4 className="mb-4 text-lg font-semibold text-gray-900">Security</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg bg-gray-50">
                  <div>
                    <div className="font-medium text-gray-900">2-Factor Authentication</div>
                    <div className="text-sm text-gray-500">Google Authenticator</div>
                  </div>
                  <span className="inline-flex px-3 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">
                    Enabled
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg bg-gray-50">
                  <div>
                    <div className="font-medium text-gray-900">API Keys</div>
                    <div className="text-sm text-gray-500">Manage your trading API access</div>
                  </div>
                  <button className="px-4 py-2 text-sm font-medium text-blue-600 rounded-lg bg-blue-50 hover:bg-blue-100">
                    Manage
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}


export default Profile;


