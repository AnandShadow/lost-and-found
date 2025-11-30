/*
  ItemCard.jsx
  - Displays item preview card with thumbnail, title, truncated description, location, type
  - Links to item details page
*/

import { Link } from 'react-router-dom';

function ItemCard({ item }) {
  const { id, title, description, location, type, imageUrl } = item;

  // Truncate description to 120 characters
  const truncatedDesc = description && description.length > 120
    ? description.substring(0, 120) + '...'
    : description;

  return (
    <Link to={`/item/${id}`} className="card">
      {imageUrl && (
        <div className="card-image">
          <img src={imageUrl} alt={title} />
        </div>
      )}
      
      <div className="card-content">
        <span className={`badge badge-${type}`}>
          {type === 'lost' ? 'Lost' : 'Found'}
        </span>
        
        <h3 className="card-title">{title}</h3>
        
        {truncatedDesc && (
          <p className="card-desc">{truncatedDesc}</p>
        )}
        
        {location && (
          <p className="card-meta">
            📍 {location}
          </p>
        )}
      </div>
    </Link>
  );
}

export default ItemCard;
