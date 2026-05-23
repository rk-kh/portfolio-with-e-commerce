import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { projects, otherProjectImages, otherProjectVideos } from '../../data/projects';
import OrderForm from '../OrderForm/OrderForm';
import './Projects.css';

const mainFilters = [
  { key: 'all', label: 'All' },
  { key: 'web', label: 'Web App' },
  { key: 'uiux', label: 'UI/UX' },
  { key: 'electronics', label: 'Electronics' },
  { key: 'other', label: 'Other ★' },
];

// ---- Project Card ----
const ProjectCard = ({ project, onOrder }) => (
  <div className="project-card glass-card">
    <div className="project-img-wrap">
      <img src={project.image} alt={project.title} loading="lazy" />
      <div className="project-overlay">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="overlay-btn">Live Demo</a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="overlay-btn overlay-btn-alt">GitHub</a>
        )}
      </div>
      {project.featured && <span className="featured-badge">Featured</span>}
    </div>
    <div className="project-body">
      <div className="project-tags">
        {project.tech?.slice(0, 3).map(t => <span key={t} className="project-tag">{t}</span>)}
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>
      {project.forSale && (
        <div className="project-buy-row">
          <span className="project-price">{project.price}</span>
          <button className="btn-buy" onClick={() => onOrder(project)}>Buy Now</button>
        </div>
      )}
    </div>
  </div>
);

// ---- Other Images view ----
const OtherImages = ({ onOrder, onGoBack }) => {
  const [idx, setIdx] = useState(0);
  const total = otherProjectImages.length;

  return (
    <div>
      <div className="other-sub-tabs">
        <button className="filter-tab active">📷 Images</button>
        <button className="filter-tab" onClick={() => onGoBack('other-videos')}>🎬 Videos</button>
        <button className="filter-tab back-btn" onClick={() => onGoBack('all')}>← All Projects</button>
      </div>

      <div className="other-featured glass-card">
        <div className="other-img-side">
          <img src={otherProjectImages[idx].image} alt={otherProjectImages[idx].title} className="other-main-img" />
          <div className="thumb-row">
            {otherProjectImages.map((img, i) => (
              <img key={img.id} src={img.image} alt={img.title}
                className={`thumb ${i === idx ? 'active' : ''}`}
                onClick={() => setIdx(i)} />
            ))}
          </div>
        </div>
        <div className="other-info">
          <h3>{otherProjectImages[idx].title}</h3>
          <p>{otherProjectImages[idx].description}</p>
          {otherProjectImages[idx].forSale && (
            <>
              <div className="project-buy-row" style={{ marginTop: '1rem' }}>
                <span className="project-price">{otherProjectImages[idx].price}</span>
                <button className="btn-buy" onClick={() => onOrder(otherProjectImages[idx])}>Buy Now</button>
              </div>
              <p className="price-note">* {otherProjectImages[idx].priceNote}</p>
            </>
          )}
          <div className="nav-arrows">
            <button className="arrow-btn" onClick={() => setIdx((idx - 1 + total) % total)}>← Prev</button>
            <span className="nav-counter">{idx + 1} / {total}</span>
            <button className="arrow-btn" onClick={() => setIdx((idx + 1) % total)}>Next →</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---- Other Videos view ----
const OtherVideos = ({ onGoBack }) => {
  const [idx, setIdx] = useState(0);
  const total = otherProjectVideos.length;
  const vid = otherProjectVideos[idx];

  return (
    <div>
      <div className="other-sub-tabs">
        <button className="filter-tab" onClick={() => onGoBack('other-images')}>📷 Images</button>
        <button className="filter-tab active">🎬 Videos</button>
        <button className="filter-tab back-btn" onClick={() => onGoBack('all')}>← All Projects</button>
      </div>

      <div className="other-featured glass-card">
        <div className="other-img-side">
          <div className="youtube-wrap">
            <iframe
              src={`https://www.youtube.com/embed/${vid.youtubeId}`}
              title={vid.title}
              frameBorder="0"
              allowFullScreen
              className="youtube-iframe"
            />
          </div>
          <div className="thumb-row">
            {otherProjectVideos.map((v, i) => (
              <img key={v.id} src={v.thumbnail} alt={v.title}
                className={`thumb ${i === idx ? 'active' : ''}`}
                onClick={() => setIdx(i)} />
            ))}
          </div>
        </div>
        <div className="other-info">
          <h3>{vid.title}</h3>
          <p>{vid.description}</p>
          <div className="nav-arrows">
            <button className="arrow-btn" onClick={() => setIdx((idx - 1 + total) % total)}>← Prev</button>
            <span className="nav-counter">{idx + 1} / {total}</span>
            <button className="arrow-btn" onClick={() => setIdx((idx + 1) % total)}>Next →</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---- Main Projects section ----
const Projects = ({ initialTab }) => {
  const [filter, setFilter] = useState('all');
  const [orderProject, setOrderProject] = useState(null);

  // Handle initial tab from URL/prop
  useEffect(() => {
    if (initialTab === 'other-images') setFilter('other-images');
    else if (initialTab === 'other-videos') setFilter('other-videos');
  }, [initialTab]);

  const filtered = (filter === 'all')
    ? projects
    : projects.filter(p => p.category === filter);

  const handleFilter = (key) => {
    if (key === 'other') { setFilter('other-images'); return; }
    setFilter(key);
  };

  const handleGoBack = (tab) => setFilter(tab);

  const isOtherView = filter === 'other-images' || filter === 'other-videos';

  return (
    <section id="projects" className="section-padding grid-bg">
      <div className="container">
        <div className="text-center mb-5">
          <div className="section-divider" />
          <h2 className="section-title">My <span className="gradient-text">Projects</span></h2>
          <p className="section-subtitle">Web apps, UI/UX designs, electronics builds & hobby projects</p>
        </div>

        {/* Main filter tabs — hide when in Other view */}
        {!isOtherView && (
          <div className="filter-tabs">
            {mainFilters.map(f => (
              <button
                key={f.key}
                className={`filter-tab ${filter === f.key ? 'active' : ''}`}
                onClick={() => handleFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        {/* Main grid */}
        {!isOtherView && (
          <div className="projects-grid">
            {filtered.length === 0
              ? <p className="no-projects">No projects in this category yet.</p>
              : filtered.map(p => <ProjectCard key={p.id} project={p} onOrder={setOrderProject} />)
            }
          </div>
        )}

        {/* Other sub-views */}
        {filter === 'other-images' && (
          <OtherImages onOrder={setOrderProject} onGoBack={handleGoBack} />
        )}
        {filter === 'other-videos' && (
          <OtherVideos onGoBack={handleGoBack} />
        )}
      </div>

      {orderProject && <OrderForm project={orderProject} onClose={() => setOrderProject(null)} />}
    </section>
  );
};

export default Projects;
