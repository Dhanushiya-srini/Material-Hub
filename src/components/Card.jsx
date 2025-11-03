import React from 'react';

const Card = ({ material }) => {
  return (
    <div className="card">
      <h3>{material.name}</h3> 
      <button>Download</button>
    </div>
  );
};

export default Card;
