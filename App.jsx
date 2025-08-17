import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import CoinList from './components/CoinList';
import CoinDetail from './components/CoinDetail';

const App = () => {
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [currency, setCurrency] = useState('usd');

  const handleSelectCoin = useCallback((coin) => {
    setSelectedCoin(coin);
    window.scrollTo(0, 0);
  }, []);

  const handleBack = useCallback(() => {
    setSelectedCoin(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
        <Header currency={currency} setCurrency={setCurrency} />
        <main>
            {selectedCoin ? (
                <CoinDetail coin={selectedCoin} onBack={handleBack} currency={currency} />
            ) : (
                <CoinList onSelectCoin={handleSelectCoin} currency={currency} />
            )}
        </main>
    </div>
  );
};

export default App;
