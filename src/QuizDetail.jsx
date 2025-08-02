// QuizDetail.jsx
import React from 'react';
import { useParams } from 'react-router-dom';

const QuizDetail = () => {
  const { id } = useParams();

  return (
    <div className="container mx-auto mt-4">
      <h1 className="text-3xl font-semibold mb-4">Quiz Detail - {id}</h1>
      {/* Quiz detail content */}
    </div>
  );
};

export default QuizDetail;
