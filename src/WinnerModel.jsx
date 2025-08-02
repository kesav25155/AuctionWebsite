import React from 'react';

const WinnerModal = ({ winner, onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-8 rounded-lg">
        <h2 className="text-3xl font-semibold mb-4">Winner</h2>
        <p className="text-lg">Team {winner + 1} wins!</p>
        <button onClick={onClose} className="mt-4 px-4 py-2 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600 focus:outline-none">
          Close
        </button>
      </div>
    </div>
  );
};

export default WinnerModal;
