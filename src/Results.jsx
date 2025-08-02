// Results.jsx
import React from 'react';

const Results = () => {
  return (
    <div className="text-center mt-8">
      <h1 className="text-3xl font-semibold mb-4">Results</h1>
      <p className="text-lg mb-4">Here are the final results of the quiz game:</p>
      {/* Results component */}
      <div className="flex justify-center">
        <div className="bg-gray-200 p-4 rounded-lg mr-4">
          <h2 className="text-xl font-semibold mb-2">Team A</h2>
          <p>Score: 20</p>
        </div>
        <div className="bg-gray-200 p-4 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Team B</h2>
          <p>Score: 15</p>
        </div>
      </div>
    </div>
  );
};

export default Results;
