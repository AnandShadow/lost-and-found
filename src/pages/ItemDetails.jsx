/*
  ItemDetails.jsx
  - Loads single item document by id from URL params
  - Shows all fields: title, image, description, location, contact, type, status, createdAt
  - "Mark Returned" button updates status to 'returned'
*/

import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const docRef = doc(db, 'items', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setItem({ id: docSnap.id, ...docSnap.data() });
        } else {
          setItem(null);
        }
      } catch (error) {
        console.error('Error fetching item:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  const handleMarkReturned = async () => {
    if (!window.confirm('Mark this item as returned? It will be removed from open listings.')) {
      return;
    }

    setUpdating(true);
    try {
      await updateDoc(doc(db, 'items', id), {
        status: 'returned'
      });
      navigate('/');
    } catch (error) {
      console.error('Error updating item:', error);
      alert('Failed to update item.');
    } finally {
      setUpdating(false);
    }
  };

  // Format timestamp to human-readable date
  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="loading">Loading item...</div>;
  }

  if (!item) {
    return (
      <div className="not-found">
        <h2>Item Not Found</h2>
        <p>The item you're looking for doesn't exist.</p>
        <Link to="/" className="btn">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="item-details">
      <Link to="/" className="back-link">← Back to listings</Link>
      
      <div className="details-card">
        {item.imageUrl && (
          <div className="details-image">
            <img src={item.imageUrl} alt={item.title} />
          </div>
        )}

        <div className="details-content">
          <span className={`badge badge-${item.type}`}>
            {item.type === 'lost' ? '🔴 Lost' : '🟢 Found'}
          </span>
          
          <h1>{item.title}</h1>
          
          {item.description && (
            <div className="detail-row">
              <strong>Description:</strong>
              <p>{item.description}</p>
            </div>
          )}

          {item.location && (
            <div className="detail-row">
              <strong>Location:</strong>
              <p>{item.location}</p>
            </div>
          )}

          <div className="detail-row">
            <strong>Contact:</strong>
            <p>{item.contact}</p>
          </div>

          <div className="detail-row">
            <strong>Status:</strong>
            <p className={`status status-${item.status}`}>
              {item.status === 'open' ? 'Open' : 'Returned'}
            </p>
          </div>

          <div className="detail-row">
            <strong>Posted:</strong>
            <p>{formatDate(item.createdAt)}</p>
          </div>

          {item.status === 'open' && (
            <button
              onClick={handleMarkReturned}
              className="btn btn-success"
              disabled={updating}
            >
              {updating ? 'Updating...' : '✓ Mark as Returned'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ItemDetails;
