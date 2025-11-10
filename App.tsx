
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CountdownTimer from './components/CountdownTimer';
import FeaturedProducts from './components/FeaturedProducts';
import InstagramCTA from './components/InstagramCTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Set the end date to the end of November of the current year
  const now = new Date();
  const endDate = new Date(now.getFullYear(), 10, 30, 23, 59, 59); // Month is 0-indexed, so 10 is November

  return (
    <div className="bg-gray-900 text-white font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <CountdownTimer targetDate={endDate} />
        <FeaturedProducts />
        <InstagramCTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
