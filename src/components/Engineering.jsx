import React from 'react'
import Card from './Card'

const Engineering = () => {
  const materials = [
    { name: 'C' },
    { name: 'C++' },
    { name: 'Java' },
    { name: 'Python' },
    { name: 'Data Structures' },
    { name: 'Algorithms' }
  ];

  return (
    <div className="page-content">
      <h1>Engineering</h1>
      <p>
        Innovate. Build. Lead. Explore a complete library of engineering materials — from fundamental concepts to advanced projects.
      </p>
      <ul>
        <li><strong>Subject-wise Notes:</strong> Access detailed notes across all branches including Computer Science, Electronics, Mechanical, Civil, and Electrical Engineering.</li>
        <li><strong>Lab Manuals:</strong> Practical guides and experiments to enhance your hands-on skills.</li>
        <li><strong>Technical Papers:</strong> Research and project papers to inspire innovation and advanced learning.</li>
        <li><strong>Empower Your Innovation:</strong> Get the right learning resources to build your future — only on E-Material Hub.</li>
      </ul>
      <div className="materials-grid">
        {materials.map((material, index) => (
          <Card key={index} material={material} />
        ))}
      </div>
    </div>
  )
}

export default Engineering
