import React, { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Card from './components/Card.jsx';
import blogData from './posts.json';

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Dynamic colors for category tags
  const getCategoryColor = (category) => {
    switch(category) {
      case 'Frontend': return '#3498db';   // Blue
      case 'Design': return '#9b59b6';     // Purple
      case 'JavaScript': return '#f1c40f'; // Yellow
      default: return '#e74c3c';
    }
  };

  const filteredPosts = blogData.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ fontFamily: '"Segoe UI", Roboto, sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column', color: '#1e293b' }}>
      
      {/* Sleek, Modern Header */}
      <Header title="⚡ DevSpace Interactive Blog" />

      <main style={{ maxWidth: '850px', width: '100%', margin: '0 auto', padding: '3rem 1.5rem', flex: '1', boxSizing: 'border-box' }}>
        
        {/* Modern Control Dashboard Panel */}
        <div style={{ backgroundColor: '#ffffff', padding: '2rem', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', marginBottom: '2.5rem' }}>
          
          <h4 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Filter & Search Dashboard
          </h4>

          {/* Glowing Search Bar Input Box */}
          <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
            <input 
              type="text" 
              placeholder="🔍 Search posts by title, frameworks, or keywords..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%', padding: '1rem 1rem 1rem 2.8rem', fontSize: '1rem', border: '2px solid #e2e8f0', borderRadius: '12px', boxSizing: 'border-box', outline: 'none', backgroundColor: '#f1f5f9', color: '#334155', transition: 'all 0.3s ease' }}
            />
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '1.2rem' }}></span>
          </div>

          {/* Premium Category Pill Buttons Row */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            {["All", "Frontend", "JavaScript", "Design"].map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '0.6rem 1.2rem',
                    borderRadius: '30px',
                    border: 'none',
                    cursor: 'pointer',
                    backgroundColor: isActive ? '#0f172a' : '#f1f5f9',
                    color: isActive ? '#ffffff' : '#475569',
                    fontWeight: '600',
                    fontSize: '0.9rem',
                    boxShadow: isActive ? '0 4px 12px rgba(15,23,42,0.3)' : 'none',
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  {cat === "All" ? "🌐 All Topics" : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Blog Feed Grid Area */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.75rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', margin: 0, color: '#0f172a' }}>Latest Publications</h2>
            <span style={{ backgroundColor: '#e2e8f0', color: '#475569', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700' }}>
              {filteredPosts.length} {filteredPosts.length === 1 ? 'Article' : 'Articles'} found
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: '#ffffff', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
              <p style={{ color: '#64748b', fontSize: '1.1rem', margin: 0, fontStyle: 'italic' }}>🚀 No articles match your active search criteria.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {filteredPosts.map((post) => (
                // Reusing Assignment 2 Card layout with stylish enhancements
                <div 
                  key={post.id} 
                  style={{ 
                    position: 'relative',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    backgroundColor: '#ffffff',
                    borderRadius: '12px'
                  }}
                >
                  {/* Dynamic Floating Category Badge Tag */}
                  <span style={{ 
                    position: 'absolute', 
                    top: '20px', 
                    right: '20px', 
                    backgroundColor: getCategoryColor(post.category), 
                    color: post.category === 'JavaScript' ? '#0f172a' : 'white', 
                    fontSize: '0.75rem', 
                    padding: '4px 12px', 
                    borderRadius: '6px', 
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    zIndex: 10
                  }}>
                    {post.category}
                  </span>
                  
                  {/* Your Assignment 2 Reusable Card */}
                  <Card heading={post.title} body={post.summary} />
                </div>
              ))}
            </div>
          )}
        </div>

      </main>

      {/* Assignment 2 Footer */}
      <Footer />
    </div>
  );
}