// QuizQuestion.jsx
import React from 'react';
import { useParams } from 'react-router-dom';


const QuizQuestion = () => {
  const { id } = useParams();

  return (
    <div className="text-center mt-8">
      <h1 className="text-3xl font-semibold mb-4">Question {id}</h1>
      <p className="text-lg mb-4">What is the capital of France?</p>
      {/* Quiz question component */}
      <div className="flex justify-center">
        <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded mr-4">Paris</button>
        <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded">Berlin</button>
      </div>
    </div>
  );
};

export default QuizQuestion;
