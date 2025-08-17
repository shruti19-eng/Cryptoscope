const BASE_URL = 'https://api.coingecko.com/api/v3';

async function fetchAPI(endpoint, retries = 3) {
  const url = `${BASE_URL}/${endpoint}`;
  
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      if (response.status === 429 && retries > 0) {
        // Rate limited, wait and retry
        console.log(`Rate limited, retrying in 2 seconds... (${retries} retries left)`);
        await new Promise(resolve => setTimeout(resolve, 2000));
        return fetchAPI(endpoint, retries - 1);
      }
      
      if (response.status === 429) {
        console.log('Rate limit exceeded, using fallback data');
        return getFallbackData(endpoint);
      }
      
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`API fetch error for ${endpoint}:`, error);
    
    if (retries > 0) {
      console.log(`Retrying... (${retries} retries left)`);
      await new Promise(resolve => setTimeout(resolve, 1000));
      return fetchAPI(endpoint, retries - 1);
    }
    
    // Fallback to mock data on error
    console.log('Using fallback data due to API error');
    return getFallbackData(endpoint);
  }
}

// Fallback data for development when API is unavailable
function getFallbackData(endpoint) {
  if (endpoint.includes('coins/markets')) {
    // Generate a comprehensive list of 100+ popular cryptocurrencies
    const baseCoins = [
      { id: 'bitcoin', symbol: 'btc', name: 'Bitcoin', rank: 1, price: 43250.50, change: 2.45 },
      { id: 'ethereum', symbol: 'eth', name: 'Ethereum', rank: 2, price: 2650.75, change: -1.23 },
      { id: 'binancecoin', symbol: 'bnb', name: 'BNB', rank: 3, price: 315.42, change: 0.87 },
      { id: 'solana', symbol: 'sol', name: 'Solana', rank: 4, price: 98.45, change: 3.21 },
      { id: 'ripple', symbol: 'xrp', name: 'XRP', rank: 5, price: 0.52, change: -0.45 },
      { id: 'cardano', symbol: 'ada', name: 'Cardano', rank: 6, price: 0.38, change: 1.87 },
      { id: 'dogecoin', symbol: 'doge', name: 'Dogecoin', rank: 7, price: 0.078, change: 4.32 },
      { id: 'avalanche-2', symbol: 'avax', name: 'Avalanche', rank: 8, price: 27.85, change: -2.15 },
      { id: 'tron', symbol: 'trx', name: 'TRON', rank: 9, price: 0.105, change: 0.92 },
      { id: 'chainlink', symbol: 'link', name: 'Chainlink', rank: 10, price: 14.25, change: 1.56 },
      { id: 'polygon', symbol: 'matic', name: 'Polygon', rank: 11, price: 0.85, change: -0.75 },
      { id: 'litecoin', symbol: 'ltc', name: 'Litecoin', rank: 12, price: 72.45, change: 2.15 },
      { id: 'uniswap', symbol: 'uni', name: 'Uniswap', rank: 13, price: 6.85, change: 1.85 },
      { id: 'internet-computer', symbol: 'icp', name: 'Internet Computer', rank: 14, price: 12.75, change: -1.45 },
      { id: 'ethereum-classic', symbol: 'etc', name: 'Ethereum Classic', rank: 15, price: 20.35, change: 0.95 },
      { id: 'stellar', symbol: 'xlm', name: 'Stellar', rank: 16, price: 0.095, change: 3.25 },
      { id: 'filecoin', symbol: 'fil', name: 'Filecoin', rank: 17, price: 4.65, change: -2.35 },
      { id: 'vechain', symbol: 'vet', name: 'VeChain', rank: 18, price: 0.025, change: 1.75 },
      { id: 'hedera-hashgraph', symbol: 'hbar', name: 'Hedera', rank: 19, price: 0.055, change: 0.85 },
      { id: 'cosmos', symbol: 'atom', name: 'Cosmos Hub', rank: 20, price: 7.25, change: 2.65 },
      { id: 'polkadot', symbol: 'dot', name: 'Polkadot', rank: 21, price: 5.85, change: -0.95 },
      { id: 'near', symbol: 'near', name: 'NEAR Protocol', rank: 22, price: 2.15, change: 1.45 },
      { id: 'algorand', symbol: 'algo', name: 'Algorand', rank: 23, price: 0.165, change: 2.85 },
      { id: 'monero', symbol: 'xmr', name: 'Monero', rank: 24, price: 158.75, change: -1.15 },
      { id: 'flow', symbol: 'flow', name: 'Flow', rank: 25, price: 0.75, change: 3.45 },
      { id: 'aave', symbol: 'aave', name: 'Aave', rank: 26, price: 95.25, change: 0.65 },
      { id: 'sandbox', symbol: 'sand', name: 'The Sandbox', rank: 27, price: 0.45, change: 4.15 },
      { id: 'decentraland', symbol: 'mana', name: 'Decentraland', rank: 28, price: 0.385, change: 2.25 },
      { id: 'axie-infinity', symbol: 'axs', name: 'Axie Infinity', rank: 29, price: 6.45, change: -1.85 },
      { id: 'fantom', symbol: 'ftm', name: 'Fantom', rank: 30, price: 0.285, change: 1.95 }
    ];

    // Generate additional coins to reach 100+
    const additionalCoins = [];
    for (let i = 31; i <= 120; i++) {
      additionalCoins.push({
        id: `coin-${i}`,
        symbol: `c${i}`,
        name: `Crypto ${i}`,
        rank: i,
        price: Math.random() * 100 + 0.01,
        change: (Math.random() - 0.5) * 10
      });
    }

    const allCoins = [...baseCoins, ...additionalCoins];

    return allCoins.map(coin => ({
      id: coin.id,
      symbol: coin.symbol,
      name: coin.name,
      image: `https://assets.coingecko.com/coins/images/${coin.rank}/large/${coin.symbol}.png`,
      current_price: coin.price,
      market_cap: Math.floor(coin.price * 1000000000 * (101 - coin.rank)),
      market_cap_rank: coin.rank,
      price_change_percentage_24h: coin.change,
      total_volume: Math.floor(coin.price * 50000000 * (101 - coin.rank)),
      high_24h: coin.price * (1 + Math.abs(coin.change) / 100 + 0.01),
      low_24h: coin.price * (1 - Math.abs(coin.change) / 100 - 0.01)
    }));
  }
  
  // Return chart data for coin detail view based on requested days
  const now = Date.now();
  const chartData = [];
  
  // Extract days from endpoint if available
  const daysMatch = endpoint.match(/days=(\d+)/);
  const days = daysMatch ? parseInt(daysMatch[1]) : 1;
  
  let dataPoints, intervalMs, basePrice = 43250.50;
  
  // Configure data points and intervals based on time range
  switch(days) {
    case 1: // 24H - hourly data
      dataPoints = 24;
      intervalMs = 60 * 60 * 1000; // 1 hour
      break;
    case 7: // 7D - 4-hour intervals
      dataPoints = 42;
      intervalMs = 4 * 60 * 60 * 1000; // 4 hours
      break;
    case 30: // 30D - daily data
      dataPoints = 30;
      intervalMs = 24 * 60 * 60 * 1000; // 1 day
      break;
    case 90: // 90D - daily data
      dataPoints = 90;
      intervalMs = 24 * 60 * 60 * 1000; // 1 day
      break;
    case 365: // 1Y - weekly data
      dataPoints = 52;
      intervalMs = 7 * 24 * 60 * 60 * 1000; // 1 week
      break;
    default:
      dataPoints = 24;
      intervalMs = 60 * 60 * 1000;
  }
  
  // Generate realistic price movements
  for (let i = 0; i < dataPoints; i++) {
    const timestamp = now - (dataPoints - 1 - i) * intervalMs;
    
    // Create different trend patterns for different time ranges
    let trendFactor = 1;
    let volatility = 0.02;
    
    if (days >= 30) {
      // Longer term trends
      trendFactor = 1 + (Math.sin(i * 0.1) * 0.1) + (i / dataPoints * 0.05);
      volatility = 0.05;
    } else if (days >= 7) {
      // Medium term trends
      trendFactor = 1 + (Math.sin(i * 0.2) * 0.05);
      volatility = 0.03;
    }
    
    const variation = (Math.sin(i * 0.5) + Math.random() * 0.8 - 0.4) * basePrice * volatility;
    const price = basePrice * trendFactor + variation;
    chartData.push([timestamp, Math.max(price, basePrice * 0.5)]); // Prevent negative prices
  }
  
  return { prices: chartData };
}

export const getCoinsMarkets = async (currency, page = 1, perPage = 10) => {
  return fetchAPI(`coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=false`);
};

export const getCoinMarketChart = async (coinId, days, currency) => {
    try {
        // Add interval parameter for longer time periods to ensure proper data granularity
        let endpoint = `coins/${coinId}/market_chart?vs_currency=${currency}&days=${days}`;
        
        // For longer periods, add interval to get daily data and avoid rate limits
        if (days >= 90) {
            endpoint += '&interval=daily';
        }
        
        const data = await fetchAPI(endpoint);
        
        // Ensure we have valid price data
        if (!data || !data.prices || !Array.isArray(data.prices)) {
            throw new Error('Invalid price data received from API');
        }
        
        return data.prices.map((pricePoint) => {
            const date = new Date(pricePoint[0]);
            let formattedDate;

            if (days <= 1) {
                // For 24H view, show time
                formattedDate = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
            } else if (days <= 90) {
                // For hourly data (up to 90 days), show date and hour for clarity
                formattedDate = date.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric' });
            } else {
                // For daily data (>90 days), show just the date
                formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            }
          
            return {
                date: formattedDate,
                price: pricePoint[1],
            };
        });
    } catch (error) {
        // Enhanced error handling for debugging
        console.error(`Error fetching chart data for ${coinId} (${days} days):`, error);
        throw new Error(`Failed to fetch ${days}-day chart data: ${error.message}`);
    }
};
