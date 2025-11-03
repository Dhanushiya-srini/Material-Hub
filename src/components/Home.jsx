import React from 'react'

const Home = () => {
  return (
    <div className="page-content">
      <h1>Welcome to E-Material Hub</h1>
      <p> 
        Your Digital Gateway to Learning Excellence. Access, explore, and excel with a curated collection of study materials, notes, and resources — all in one place. Empowering students, educators, and lifelong learners with reliable, high-quality academic content.
      </p>
      <h2>Why Choose E-Material Hub?</h2>
      <p>
        Discover the unique features that make E-Material Hub the ultimate platform for academic success. Our platform is designed to cater to the diverse needs of learners across various disciplines, providing seamless access to high-quality resources.
      </p>
      <div className="features-grid">
        <div className="feature-card">
          <h3>📚 Vast Collection</h3>
          <p>From handwritten notes to research papers, we provide organized and topic-wise materials that simplify your learning journey.</p>
        </div>
        <div className="feature-card">
          <h3>⚡ Easy Access & Search</h3>
          <p>Find what you need instantly with our intelligent search and categorization system — no more endless scrolling.</p>
        </div>
        <div className="feature-card">
          <h3>🌐 Anytime, Anywhere</h3>
          <p>All your learning materials in one accessible digital space — available 24/7 on any device.</p>
        </div>
      </div>
    </div>
  );
}

export default Home