// Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="text-center mt-8">
      <h1 className="text-3xl font-semibold mb-4">Welcome to Quiz Game!</h1>
      <p className="text-lg mb-4">Click below to start the auction.</p>
      <Link to="/auction" className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded">Start Auction</Link>
    </div>
  );
};

export default Home;
