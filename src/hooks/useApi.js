import { useState, useCallback } from 'react';
import { useAuth } from './useAuth.jsx';
import { cryptoData } from '../data/cryptoData.js';


/**
 * Custom hook for API calls with loading and error states
 * @returns {Object} API utilities
 */
function useApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { token } = useAuth();

  const API = import.meta.env.VITE_API_URL;

  /**
   * Generic API call wrapper
   * @param {Function} apiCall - Async function to execute
   * @returns {Promise} Result of the API call
   */
  const execute = useCallback(async (apiCall) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await apiCall();
      setLoading(false);
      return { success: true, data: result };
    } catch (err) {
      setError(err.message || 'An error occurred');
      setLoading(false);
      return { success: false, error: err.message };
    }
  }, [token]);

  /**
   * Fetch all cryptocurrencies - GET /crypto
   */
  const fetchCrypto = useCallback(async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, data: cryptoData });
      }, 800);
    });
  }, []);


  /**
   * Fetch top gainers - GET /crypto/gainers
   */
  const fetchGainers = useCallback(async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const gainers = cryptoData.filter(crypto => !crypto.change.includes('-')).slice(0, 50);
        resolve({ success: true, data: gainers });
      }, 600);
    });
  }, []);


  /**
   * Fetch new listings - GET /crypto/new
   */
  const fetchNew = useCallback(async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newListings = cryptoData.slice(0, 15);
        resolve({ success: true, data: newListings });
      }, 700);
    });
  }, []);


  /**
   * Create new cryptocurrency - POST /crypto
   */
  const createCrypto = useCallback(async (cryptoData) => {
    return execute(async () => {
      const response = await fetch(`${API}/crypto`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(cryptoData),
      });
      if (!response.ok) throw new Error('Failed to create crypto');
      return response.json();
    });
  }, [execute, API, token]);

  /**
   * Fetch user portfolio (mock for now)
   */
  const fetchPortfolio = useCallback(async () => {
    return execute(async () => {
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Mock portfolio data
      return {
        holdings: [
          { cryptoId: 'bitcoin', amount: 0.5, avgBuyPrice: 58000 },
          { cryptoId: 'ethereum', amount: 2.3, avgBuyPrice: 3200 },
          { cryptoId: 'solana', amount: 15, avgBuyPrice: 95 },
          { cryptoId: 'cardano', amount: 500, avgBuyPrice: 0.45 }
        ],
        totalValue: 0,
        totalGain: 0
      };
    });
  }, [execute]);

  /**
   * Execute a buy order
   */
  const executeBuy = useCallback(async (cryptoId, amount, paymentMethod) => {
    return execute(async () => {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      return {
        orderId: Date.now(),
        cryptoId,
        amount,
        paymentMethod,
        status: 'completed',
        timestamp: new Date().toISOString()
      };
    });
  }, [execute]);

  /**
   * Execute a sell order
   */
  const executeSell = useCallback(async (cryptoId, amount) => {
    return execute(async () => {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      return {
        orderId: Date.now(),
        cryptoId,
        amount,
        status: 'completed',
        timestamp: new Date().toISOString()
      };
    });
  }, [execute]);

  return {
    loading,
    error,
    fetchCrypto,
    fetchGainers,
    fetchNew,
    createCrypto,
    fetchPortfolio,
    executeBuy,
    executeSell, // Keep for trading mock
  };
}

export default useApi;
