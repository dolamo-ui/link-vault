// File: src/App.tsx
import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import BookmarkForm from './components/Bookmarkform';
import Footer from './components/Footer';
import './App.css';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="App">
      {/* Top Navigation with search input */}
      <Navigation searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <main>
       
        <HeroSection />

     
        <BookmarkForm searchQuery={searchQuery} />
      </main>

      {/* Site Footer */}
      <Footer />
    </div>
  );
};

export default App;
