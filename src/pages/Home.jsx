/*
  Home.jsx
  - Fetches items from Firestore 'items' collection ordered by createdAt desc
  - Client-side filtering: status === 'open', type filter, search in title/description
  - Renders ItemCard grid
*/

import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import ItemCard from '../components/ItemCard';

function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all' | 'lost' | 'found'
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchItems = async () => {
      try {
        console.log('Fetching items from Firestore...');
        // Simplified query without orderBy to avoid index requirement
        const colRef = collection(db, 'items');
        const snapshot = await getDocs(colRef);
        console.log('Fetch successful! Items:', snapshot.docs.length);
        
        if (isMounted) {
          const itemsList = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));
          // Sort client-side instead
          itemsList.sort((a, b) => {
            const dateA = a.createdAt?.toDate?.() || new Date(0);
            const dateB = b.createdAt?.toDate?.() || new Date(0);
            return dateB - dateA;
          });
          setItems(itemsList);
          setError(null);
          setLoading(false);
        }
      } catch (error) {
        console.error('Firestore Error:', error.code, error.message);
        if (isMounted) {
          setError(`Error: ${error.code || error.message}`);
          setLoading(false);
        }
      }
    };

    fetchItems();

    return () => {
      isMounted = false;
    };
  }, []);

  // Client-side filtering
  const visibleItems = items.filter(item => {
    // Only show open items
    if (item.status !== 'open') return false;
    
    // Type filter
    if (filter !== 'all' && item.type !== filter) return false;
    
    // Search filter (title or description)
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const titleMatch = item.title?.toLowerCase().includes(q);
      const descMatch = item.description?.toLowerCase().includes(q);
      if (!titleMatch && !descMatch) return false;
    }
    
    return true;
  });

  if (loading) {
    return <div className="loading">Loading items...</div>;
  }

  if (error) {
    return (
      <div className="error-message">
        <h2>⚠️ Connection Error</h2>
        <p>{error}</p>
        <p className="hint">Make sure you've added your Firebase config keys to <code>src/firebase.js</code></p>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="home">
      <h1>Campus Lost & Found</h1>
      
      {/* Controls */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search title or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Items</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>
      </div>

      {/* Items Grid */}
      {visibleItems.length === 0 ? (
        <p className="no-items">No items found.</p>
      ) : (
        <div className="grid">
          {visibleItems.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
