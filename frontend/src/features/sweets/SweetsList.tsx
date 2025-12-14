import { useSweets } from '../../hooks/useSweets';
import { SweetCard } from '../../components/SweetCard';
import { useState } from 'react';
import { sweetsApi } from '../../api/sweets';

export const SweetsList = () => {
  const { sweets, loading, refetch } = useSweets();
  const [searchName, setSearchName] = useState('');
  const [searchCategory, setSearchCategory] = useState('');
  const [filteredSweets, setFilteredSweets] = useState(sweets);

  const handleSearch = async () => {
    try {
      const results = await sweetsApi.search({
        name: searchName || undefined,
        category: searchCategory || undefined,
      });
      setFilteredSweets(results);
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  const displaySweets = searchName || searchCategory ? filteredSweets : sweets;

  if (loading) {
    return <div className="text-center py-20">Loading sweets...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Welcome to Sweet Beat 🍬
      </h1>

      <div className="mb-8 flex gap-4 justify-center">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sweet-pink"
        />
        <input
          type="text"
          placeholder="Search by category..."
          value={searchCategory}
          onChange={(e) => setSearchCategory(e.target.value)}
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sweet-pink"
        />
        <button
          onClick={handleSearch}
          className="px-6 py-2 bg-sweet-pink text-white rounded-lg hover:bg-pink-400"
        >
          Search
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displaySweets.map((sweet) => (
          <SweetCard key={sweet.id} sweet={sweet} onPurchaseComplete={refetch} />
        ))}
      </div>

      {displaySweets.length === 0 && (
        <p className="text-center text-gray-500 py-20">No sweets found</p>
      )}
    </div>
  );
};
