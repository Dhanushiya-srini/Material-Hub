import React from 'react'
import Card from './Card'

const ArtsAndScience = () => {
  const materials = [
    { name: 'Physics' },
    { name: 'Chemistry' },
    { name: 'Mathematics' },
    { name: 'Biology' },
    { name: 'Literature' },
    { name: 'History' }
  ];

  return (
    <div className="page-content">
      <h1>Arts and Science</h1>
      <p>
        Where Knowledge Meets Creativity. Discover a diverse range of study materials for Arts, Humanities, and Science disciplines.
      </p>
      <ul>
        <li><strong>Science Subjects:</strong> Explore Physics, Chemistry, Mathematics, and Biology with in-depth notes and resources.</li>
        <li><strong>Arts and Humanities:</strong> Dive into Literature, History, and other creative fields with curated materials.</li>
        <li><strong>Commerce:</strong> Access business and economics resources to build your expertise.</li>
        <li><strong>Fuel Your Curiosity:</strong> Learn beyond boundaries with organized and reliable resources on E-Material Hub.</li>
      </ul>
      <div className="materials-grid">
        {materials.map((material, index) => (
          <Card key={index} material={material} />
        ))}
      </div>
    </div>
  )
}

export default ArtsAndScience
