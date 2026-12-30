import React, { useEffect, useRef, useState } from 'react';

// ===== DATA =====
import {
  PERSONAL,
  PROFESSIONAL_SUMMARY,
  ABOUT,
  EDUCATION,
  TECHNICAL_SKILLS,
  SOFT_SKILLS,
  LANGUAGES,
  PROJECTS,
  ACHIEVEMENTS,
  RESUME,
  CONTACT,
} from './data/portfolio';

// Renders the dark "services-list" style section used for
// Education, Skills, Soft Skills, and Achievements.
const renderSection = (title, items) => (
  <section className="services-section" style={{ backgroundColor: '#0C0C0C', color: '#fff', padding: '80px 20px', borderRadius: '40px' }}>
    <div className="fade-in" style={{ '--fade-y': '40px' }} data-delay="0">
      <h2 className="services-heading">{title}</h2>
    </div>
    <div className="services-list">
      {items.map((item, i) => (
        <div className="service-item-wrap fade-in" key={i} style={{ '--fade-y': '30px' }} data-delay={i * 100}>
          {i > 0 && <div className="service-divider" style={{ borderTop: '1px solid rgba(255,255,255,0.15)' }}></div>}
          <div className="service-item">
            <span className="service-number">{item.number}</span>
            <div className="service-info">
              <span className="service-name">{item.name}</span>
              <span className="service-desc">{item.description}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

// Project Gallery / Slider Component
function ProjectGallery({ screenshots, projectName }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const touchStartXRef = useRef(null);

  if (!screenshots || screenshots.length === 0) {
    return (
      <div className="project-placeholder-preview">
        <div className="project-placeholder-inner">
          <span className="project-placeholder-tag">In Development</span>
          <p className="project-placeholder-text">Screenshots and live demo coming soon</p>
        </div>
      </div>
    );
  }

  const current = screenshots[activeIndex] || screenshots[0];
  const total = screenshots.length;

  const handlePrev = (e) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartXRef.current;
    if (diff > 45) {
      handlePrev();
    } else if (diff < -45) {
      handleNext();
    }
    touchStartXRef.current = null;
  };

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + total) % total);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % total);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, total]);

  return (
    <div className="project-gallery-wrapper">
      {/* Main Showcase Viewport */}
      <div
        className="project-gallery-main"
        onClick={() => setIsLightboxOpen(true)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        title="Click to view full screenshot"
      >
        <div className="project-gallery-badges">
          <span className="project-gallery-counter">
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {current.title}
          </span>
          <span className="project-gallery-expand-hint">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
            Expand
          </span>
        </div>

        <img
          key={current.url}
          src={current.url}
          alt={`${projectName} - ${current.title}`}
          className="project-gallery-main-img"
          loading="lazy"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              className="gallery-nav-btn gallery-nav-prev"
              onClick={handlePrev}
              aria-label="Previous screenshot"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              className="gallery-nav-btn gallery-nav-next"
              onClick={handleNext}
              aria-label="Next screenshot"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* 3 Thumbnails Row */}
      {total > 1 && (
        <div className="project-gallery-thumbnails">
          {screenshots.map((shot, idx) => (
            <button
              type="button"
              key={idx}
              className={`project-gallery-thumb ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${shot.title}`}
            >
              <div className="project-gallery-thumb-img-wrap">
                <img src={shot.url} alt={shot.title} loading="lazy" />
              </div>
              <span className="project-gallery-thumb-label">{shot.title}</span>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Fullscreen Modal */}
      {isLightboxOpen && (
        <div className={`project-lightbox-overlay open`} onClick={() => setIsLightboxOpen(false)}>
          <div className={`project-lightbox-modal open`} onClick={(e) => e.stopPropagation()}>
            <div className="project-lightbox-header">
              <div className="project-lightbox-info">
                <span className="project-lightbox-title">{projectName} — {current.title}</span>
                {current.caption && <span className="project-lightbox-caption">{current.caption}</span>}
              </div>
              <button
                type="button"
                className="project-lightbox-close"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <div className="project-lightbox-body">
              {total > 1 && (
                <button
                  type="button"
                  className="project-lightbox-nav prev"
                  onClick={handlePrev}
                  aria-label="Previous image"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
              )}

              <img
                src={current.url}
                alt={`${projectName} - ${current.title}`}
                className="project-lightbox-img"
              />

              {total > 1 && (
                <button
                  type="button"
                  className="project-lightbox-nav next"
                  onClick={handleNext}
                  aria-label="Next image"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              )}
            </div>

            {total > 1 && (
              <div className="project-lightbox-footer">
                <div className="project-lightbox-dots">
                  {screenshots.map((s, idx) => (
                    <button
                      type="button"
                      key={idx}
                      className={`project-lightbox-dot ${idx === activeIndex ? 'active' : ''}`}
                      onClick={() => setActiveIndex(idx)}
                      title={s.title}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const animatedTextRef = useRef(null);
  const projectsSectionRef = useRef(null);

  useEffect(() => {
    // Fade-in observer
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || '0', 10);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '50px', threshold: 0 });

    document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

    // Scroll listeners
    const handleScroll = () => {
      if (animatedTextRef.current) {
        const rect = animatedTextRef.current.getBoundingClientRect();
        const viewH = window.innerHeight;
        const start = viewH * 0.8;
        const end = viewH * 0.2;
        const totalHeight = rect.height + (start - end);
        const scrolled = start - rect.top;
        const progress = Math.max(0, Math.min(1, scrolled / totalHeight));

        const chars = animatedTextRef.current.querySelectorAll('.char-visible');
        const total = chars.length;
        chars.forEach((charEl, i) => {
          const charProgress = i / total;
          const charStart = Math.max(0, charProgress - 0.1);
          const charEnd = Math.min(1, charProgress + 0.05);
          let opacity;
          if (progress <= charStart) opacity = 0.2;
          else if (progress >= charEnd) opacity = 1;
          else opacity = 0.2 + (0.8 * (progress - charStart) / (charEnd - charStart));
          charEl.style.opacity = opacity;
        });
      }

      if (projectsSectionRef.current) {
        const rect = projectsSectionRef.current.getBoundingClientRect();
        const sectionHeight = projectsSectionRef.current.scrollHeight;
        const scrolled = -rect.top;
        const progress = Math.max(0, Math.min(1, scrolled / (sectionHeight - window.innerHeight)));

        const totalCards = PROJECTS.length;
        document.querySelectorAll('.project-card').forEach(card => {
          const index = parseInt(card.dataset.projectIndex, 10);
          const rangeStart = index / totalCards;
          const targetScale = 1 - (totalCards - 1 - index) * 0.03;
          let scale;
          if (progress <= rangeStart) scale = 1;
          else scale = 1 - (1 - targetScale) * ((progress - rangeStart) / (1 - rangeStart));
          scale = Math.max(targetScale, Math.min(1, scale));
          card.style.transform = `scale(${scale})`;
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <main style={{ backgroundColor: '#0C0C0C', overflowX: 'clip' }}>

      {/* ===== HERO SECTION ===== */}
      <section className="hero">
        <div className="hero-inner">
          <div className="fade-in" style={{ '--fade-y': '-20px' }} data-delay="0">
            <nav className="navbar">
              <a href="#about">About</a>
              <a href="#education">Education</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>

          <div className="hero-title-wrap fade-in" style={{ '--fade-y': '40px' }} data-delay="150">
            <h1 className="hero-subtitle hero-heading">HI, I'M</h1>
            <h1 className="hero-title hero-heading">PRAVEEN</h1>
          </div>

          <div style={{ flex: 1 }}></div>

          <div className="hero-bottom">
            <div className="fade-in" style={{ '--fade-y': '20px' }} data-delay="350">
              <p className="hero-tagline">{PERSONAL.tagline}</p>
            </div>
            <div className="fade-in" style={{ '--fade-y': '20px' }} data-delay="500">
              <a href="#contact" className="contact-btn">Contact Me</a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className="about-section" id="about">
        <div className="about-content">
          <div className="about-inner">
            <div className="fade-in" style={{ '--fade-y': '40px' }} data-delay="0">
              <h2 className="about-heading hero-heading">{ABOUT.title}</h2>
            </div>
            <p className="about-text" id="animatedText" ref={animatedTextRef}>
              {ABOUT.intro.split('').map((char, i) => (
                <span className="char" key={i} data-index={i}>
                  <span className="char-placeholder">{char === ' ' ? '\u00A0' : char}</span>
                  <span className="char-visible" style={{ opacity: 0.2 }}>{char === ' ' ? '\u00A0' : char}</span>
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* ===== CAREER OBJECTIVE ===== */}
      <div id="career-objective">
        <section className="services-section" style={{ backgroundColor: '#0C0C0C', color: '#fff', padding: '80px 20px', borderRadius: '40px' }}>
          <div className="fade-in" style={{ '--fade-y': '40px' }} data-delay="0">
            <h2 className="services-heading">Career Objective</h2>
          </div>
          <div className="services-list">
            <div className="service-item-wrap fade-in" style={{ '--fade-y': '30px' }} data-delay="0">
              <div className="service-item">
                <span className="service-number">01</span>
                <div className="service-info">
                  <span className="service-name">Professional Summary</span>
                  <span className="service-desc">{PROFESSIONAL_SUMMARY}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ===== EDUCATION ===== */}
      <div id="education">
        {renderSection("Education", EDUCATION.map((edu, i) => ({
          number: String(i + 1).padStart(2, '0'),
          name: edu.degree,
          description: `${edu.institution} · ${edu.duration} · ${edu.status}`,
        })))}
      </div>

      {/* ===== TECHNICAL SKILLS ===== */}
      <div id="skills">
        <section className="services-section" style={{ backgroundColor: '#0C0C0C', color: '#fff', padding: '80px 20px', borderRadius: '40px' }}>
          <div className="fade-in" style={{ '--fade-y': '40px' }} data-delay="0">
            <h2 className="services-heading">Technical Skills</h2>
          </div>
          <div className="skills-container">
      {TECHNICAL_SKILLS.map((skill, i) => (
        <span key={i} className="skill-chip">
        {skill}
        </span>
      ))}
    </div>
        </section>
      </div>

      {/* ===== SOFT SKILLS ===== */}
      <div id="soft-skills">
        <section className="services-section" style={{ backgroundColor: '#0C0C0C', color: '#fff', padding: '80px 20px', borderRadius: '40px' }}>
          <div className="fade-in" style={{ '--fade-y': '40px' }} data-delay="0">
            <h2 className="services-heading">Soft Skills</h2>
          </div>
          <div className="services-list">
            {SOFT_SKILLS.map((skill, i) => (
              <div className="service-item-wrap fade-in" key={i} style={{ '--fade-y': '30px' }} data-delay={i * 50}>
                {i > 0 && <div className="service-divider" style={{ borderTop: '1px solid rgba(255,255,255,0.15)' }}></div>}
                <div className="service-item">
                  <span className="service-number">{String(i + 1).padStart(2, '0')}</span>
                  <div className="service-info">
                    <span className="service-name">{skill}</span>
                    <span className="service-desc">Proficient in this area.</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ===== LANGUAGES ===== */}
      <div id="languages">
        <section className="services-section" style={{ backgroundColor: '#0C0C0C', color: '#fff', padding: '80px 20px', borderRadius: '40px' }}>
          <div className="fade-in" style={{ '--fade-y': '40px' }} data-delay="0">
            <h2 className="services-heading">Languages</h2>
          </div>
          <div className="languages-container">
      {LANGUAGES.map((lang, i) => (
        <span key={i} className="lang-tag">
        {lang.name}
        </span>
      ))}
    </div>
        </section>
      </div>

      {/* ===== PROJECTS SECTION ===== */}
      <section className="projects-section" id="projects" ref={projectsSectionRef}>
        <div className="projects-heading-wrap">
          <div className="fade-in" style={{ '--fade-y': '40px' }} data-delay="0">
            <h2 className="projects-heading hero-heading">Projects</h2>
          </div>
        </div>
        <div id="projectCards">
          {PROJECTS.map((project, index) => (
            <div className="project-card-container" key={index}>
              <div className="project-card" data-project-index={index}>
                <div className="project-card-header">
                  <div className="project-card-meta">
                    <span className="project-card-number">{project.number}</span>
                    <div className="project-card-info">
                      <span className="project-card-category">{project.category}</span>
                      <span className="project-card-name">{project.name}</span>
                    </div>
                  </div>
                  {project.live_demo
                    ? <a href={project.live_demo} className="live-project-btn" target="_blank" rel="noopener noreferrer">Live Project</a>
                    : <span className="live-project-btn" style={{ opacity: 0.4, cursor: 'default' }}>Live Project</span>}
                </div>
                <p className="project-card-desc">{project.description}</p>
                  {project.technologies && (
                    <div className="project-card-tags">
                      {project.technologies.split(',').map((tech, i) => (
                        <span key={i} className="project-tech-tag">{tech.trim()}</span>
                      ))}
                    </div>
                  )}
                <div className="project-card-images">
                  <ProjectGallery
                    screenshots={project.screenshots}
                    projectName={project.name}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== ACHIEVEMENTS ===== */}
      {ACHIEVEMENTS.length > 0 && <div id="achievements">{renderSection("Achievements", ACHIEVEMENTS)}</div>}

      {/* ===== RESUME ===== */}
      <div id="resume">
        <section className="services-section" style={{ backgroundColor: '#0C0C0C', color: '#fff', padding: '80px 20px', borderRadius: '40px' }}>
          <div className="fade-in" style={{ '--fade-y': '40px' }} data-delay="0">
            <h2 className="services-heading">Resume Download</h2>
          </div>
          <div className="services-list">
            <div className="service-item-wrap fade-in" style={{ '--fade-y': '30px' }} data-delay="0">
              <div className="service-item">
                <span className="service-number">01</span>
                <div className="service-info">
                  <span className="service-name">{RESUME.filename}</span>
                  <span className="service-desc">
                    Download your resume PDF here.
                  </span>
                  <a href={RESUME.fileUrl} download className="live-project-btn" style={{ marginTop: '12px' }}>Download Resume</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ===== CONTACT ===== */}
      <section id="contact" style={{ padding: '80px 20px', textAlign: 'center', color: '#D7E2EA', backgroundColor: '#0C0C0C' }}>
        <h2 className="hero-heading" style={{ fontSize: 'clamp(2rem, 6vw, 80px)', marginBottom: '20px' }}>Contact Me</h2>
        <p style={{ marginBottom: '20px', fontWeight: '300' }}>Interested in working together or want to chat?</p>
        <p style={{ marginBottom: '30px', fontWeight: '300', opacity: 0.8 }}>{CONTACT.location}</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <a href={`mailto:${CONTACT.email}`} className="contact-btn">{CONTACT.email}</a>
          <a href={`https://${CONTACT.github}`} className="contact-btn" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={`https://${CONTACT.linkedin}`} className="contact-btn" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="contact-btn">{CONTACT.phone}</a>
        </div>
      </section>

    </main>
  );
}