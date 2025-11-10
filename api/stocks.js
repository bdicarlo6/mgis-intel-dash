/**
 * Serverless function for fetching competitor stock data
 * Deployed on Vercel as /api/stocks
 *
 * This function securely fetches stock prices from API Ninjas
 * and returns formatted data for the dashboard
 */

// Define the companies we're tracking
const COMPANIES = [
  { ticker: 'AAPL', name: 'Apple Inc.' },
  { ticker: 'MSFT', name: 'Microsoft Corporation' },
  { ticker: 'GOOGL', name: 'Alphabet Inc. (Google)' },
  { ticker: 'META', name: 'Meta Platforms Inc.' },
  { ticker: 'AMZN', name: 'Amazon.com Inc.' }
];

/**
 * Fetch stock price for a single ticker
 * @param {string} ticker - Stock ticker symbol
 * @param {string} apiKey - API Ninjas API key
 * @returns {Promise<Object>} Stock data with price information
 */
async function fetchStockPrice(ticker, apiKey) {
  const url = `https://api.api-ninjas.com/v1/stockprice?ticker=${ticker}`;

  const response = await fetch(url, {
    headers: {
      'X-Api-Key': apiKey
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${ticker}: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}

/**
 * Main serverless function handler
 * @param {Request} request - HTTP request object
 * @returns {Response} JSON response with stock data
 */
export default async function handler(request, response) {
  // Set CORS headers for browser access
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS request for CORS preflight
  if (request.method === 'OPTIONS') {
    return response.status(200).end();
  }

  // Only allow GET requests
  if (request.method !== 'GET') {
    return response.status(405).json({
      error: 'Method not allowed',
      message: 'Only GET requests are supported'
    });
  }

  try {
    // Get API key from environment variables
    const apiKey = process.env.API_KEY;

    if (!apiKey) {
      console.error('API_KEY environment variable is not set');
      return response.status(500).json({
        error: 'Configuration error',
        message: 'Server configuration is incomplete'
      });
    }

    // Fetch all stock prices concurrently for better performance
    const stockPromises = COMPANIES.map(async (company) => {
      try {
        const stockData = await fetchStockPrice(company.ticker, apiKey);

        return {
          ticker: company.ticker,
          companyName: company.name,
          price: stockData.price || 0,
          timestamp: new Date().toISOString()
        };
      } catch (error) {
        console.error(`Error fetching ${company.ticker}:`, error.message);

        // Return partial data with error flag instead of failing completely
        return {
          ticker: company.ticker,
          companyName: company.name,
          price: null,
          error: true,
          errorMessage: error.message,
          timestamp: new Date().toISOString()
        };
      }
    });

    // Wait for all requests to complete
    const results = await Promise.all(stockPromises);

    // Check if all requests failed
    const allFailed = results.every(result => result.error);
    if (allFailed) {
      return response.status(503).json({
        error: 'Service unavailable',
        message: 'Unable to fetch stock data from API',
        data: results
      });
    }

    // Return successful results
    return response.status(200).json({
      success: true,
      timestamp: new Date().toISOString(),
      data: results
    });

  } catch (error) {
    console.error('Unexpected error in stocks API:', error);

    return response.status(500).json({
      error: 'Internal server error',
      message: 'An unexpected error occurred while fetching stock data'
    });
  }
}
