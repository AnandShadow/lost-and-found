/*
  Header.jsx
  - Site header with title and navigation
  - Responsive: horizontal on larger screens, stacks on mobile
*/

import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          🔍 Lost & Found
        </Link>
        
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/add" className="btn btn-primary">+ Add Item</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
