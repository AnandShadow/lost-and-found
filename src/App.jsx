/*
  App.jsx
  - Main app component with Header and Routes
  - Routes: Home ("/"), AddItem ("/add"), ItemDetails ("/item/:id")
*/

import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import AddItem from './pages/AddItem';
import ItemDetails from './pages/ItemDetails';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddItem />} />
          <Route path="/item/:id" element={<ItemDetails />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
