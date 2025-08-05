// File: src/App.tsx
import React from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import BookmarkForm from './components/Bookmarkform';
import Footer from './components/Footer';
import './App.css'; // global styles if needed

const App: React.FC = () => {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <BookmarkForm />
      </main>
      <Footer />
    </>
  );
};

export default App; 