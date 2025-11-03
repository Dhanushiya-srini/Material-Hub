import React from 'react'
import Card from './Card'

const Medical = () => {
  const materials = [
    { name: 'Anatomy' },
    { name: 'Physiology' },
    { name: 'Pharmacology' },
    { name: 'Pathology' },
    { name: 'Microbiology' },
    { name: 'Biochemistry' }
  ];

  return (
    <div className="page-content">
      <h1>Medical</h1>
      <p>
        Learn. Heal. Serve. Access trusted and detailed study materials for Medical, Nursing, and Paramedical courses.
      </p>
      <ul>
        <li><strong>Anatomy Charts:</strong> Visual guides to understand human body structures.</li>
        <li><strong>Clinical Guides:</strong> Practical notes and protocols for medical practice.</li>
        <li><strong>Research Notes:</strong> Latest findings and studies to stay updated.</li>
        <li><strong>Master Your Field:</strong> Gain clarity and confidence with resources on E-Material Hub — because every great doctor begins with the right knowledge.</li>
      </ul>
      <div className="materials-grid">
        {materials.map((material, index) => (
          <Card key={index} material={material} />
        ))}
      </div>
    </div>
  )
}

export default Medical
