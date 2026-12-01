import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Play,
  Sparkles,
  X,
  Youtube
} from 'lucide-react';
import {
  profileInfo,
  projectCategories,
  reelSubCategories,
  projects,
  Project
} from './data/portfolioData';
import { VideoModal, getProjectThumbnail, handleThumbnailFallback } from './components/VideoModal';

// Apna WhatsApp number (country code ke saath, bina + ke) aur CallMeBot API key yahan dalein
const WHATSAPP_PHONE = '91XXXXXXXXXX';
const CALLMEBOT_API_KEY = 'YOUR_API_KEY';

function App() {
  const [category, setCategory] = useState<string>('All Projects');
  const [reelSubCategory, setReelSubCategory] = useState<string>('All Reels');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [contactOpen, setContactOpen] = useState(false);
  const [inquiryCategory, setInquiryCategory] = useState<string>('Reels');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [projectNotes, setProjectNotes] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [showreelPaused, setShowreelPaused] = useState(false);

  const showreelSlides = useMemo(() => {
    const featured = projects.filter((p) => p.featured);
    const diverseHighlights = [
      projects.find((p) => p.category === 'Brand & Commercials'),
      projects.find((p) => p.category === 'Wedding Films'),
      projects.find((p) => p.category === 'Fashion Reels'),
      projects.find((p) => p.category === 'Election & Political')
    ].filter((p): p is Project => Boolean(p));

    const seen = new Set<number>();
    return [...featured, ...diverseHighlights]
      .filter((p) => {
        if (seen.has(p.id)) return false;
        seen.add(p.id);
        return true;
      })
      .slice(0, 6);
  }, []);

  const currentSlide = showreelSlides[activeSlide] || projects[0];

  useEffect(() => {
    if (showreelPaused || selectedProject || contactOpen || showreelSlides.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % showreelSlides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [showreelPaused, selectedProject, contactOpen, showreelSlides.length]);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + showreelSlides.length) % showreelSlides.length);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % showreelSlides.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (contactOpen) setContactOpen(false);
        if (menuOpen) setMenuOpen(false);
      }
    };
    if (contactOpen) {
      document.body.style.overflow = 'hidden';
    } else if (!selectedProject) {
      document.body.style.overflow = '';
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (!selectedProject) {
        document.body.style.overflow = '';
      }
    };
  }, [contactOpen, menuOpen, selectedProject]);

  // Filtered projects (including Reels sub-categories: Client, AI, Wedding)
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (category === 'All Projects') return true;
      if (category === 'Reels') {
        if (reelSubCategory === 'Wedding') {
          return p.reelSubCategory === 'Wedding' || p.category === 'Wedding Films';
        }
        if (p.category !== 'Reels') return false;
        if (reelSubCategory === 'All Reels') return true;
        return p.reelSubCategory === reelSubCategory;
      }
      return p.category === category;
    });
  }, [category, reelSubCategory]);

  // Sirf 2 rows (4 columns x 2 rows = 8 projects) show karne ke liye
  const displayedProjects = useMemo(() => {
    return filteredProjects.slice(0, 8);
  }, [filteredProjects]);

  const toggleSave = (id: number) => {
    setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleDiscussProject = (p: Project) => {
    setInquiryCategory(p.category);
    setContactOpen(true);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    const formattedMessage =
      `🎬 *NEW PORTFOLIO INQUIRY*\n` +
      `-------------------------\n` +
      `👤 *Name:* ${senderName}\n` +
      `📧 *Email:* ${senderEmail}\n` +
      `📱 *Phone:* ${senderPhone}\n` +
      `🎯 *Category:* ${inquiryCategory}\n` +
      `📝 *Project Notes:*\n${projectNotes}`;

    try {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(
        formattedMessage
      )}&apikey=${CALLMEBOT_API_KEY}`;

      await fetch(url, { mode: 'no-cors' });
      setSent(true);
    } catch {
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  const featuredProject = projects.find((p) => p.featured) || projects[0];
  const fashionHighlight = projects.find((p) => p.category === 'Fashion Reels') || projects[0];
  const campaignHighlight = projects.find((p) => p.category === 'Election & Political') || projects[0];

  return (
    <div className={mode === 'dark' ? 'app darkmode' : 'app'}>
      {/* Topbar Header */}
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="mark">◈</span>
          <b>DIVYANSHU</b>
        </a>

        <nav className={menuOpen ? 'navlinks open' : 'navlinks'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>HOME</a>
          <a href="#showreel" onClick={() => setMenuOpen(false)}>SHOWREEL</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>WORK / PROJECTS</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT & SKILLS</a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              setContactOpen(true);
            }}
          >
            CONTACT
          </a>
        </nav>

        <div className="navright">
          <button
            className="themebtn"
            onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}
            title="Toggle Light/Dark Theme"
          >
            {mode === 'light' ? '🌙' : '☀️'}
          </button>
          <button
            type="button"
            className="resume-btn"
            onClick={() => setContactOpen(true)}
            title="Contact Divyanshu"
          >
            HIRE ME <ArrowUpRight size={12} />
          </button>
          <button className="blackpill" onClick={() => setContactOpen(true)}>
            LET'S TALK <ArrowUpRight size={12} />
          </button>
        </div>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <main>
        {/* Editorial Hero Section */}
        <section className="hero" id="home">
          <div className="hero-meta">
            <span>✳ &nbsp; HIGH-IMPACT VISUAL STORYTELLER</span>
            <span>+ &nbsp; VIDEO EDITOR & CREATIVE DIRECTOR</span>
          </div>

          <div className="hero-title">
            <p>PORTFOLIO & SHOWCASE</p>
            <h1>
              DIVYAN<span>S</span><i>HU</i>
              <b className="star">✦</b>
            </h1>
            <div className="redblock" />
          </div>

          <div className="hero-labels">
            <span>CLIENT REELS · AI REELS · WEDDINGS</span>
            <span>COMMERCIALS · FASHION · CAMPAIGNS</span>
          </div>

          {/* Interactive Floating 3D Video Cards Collage */}
          <div className="collage">
            <div
              className="collage-card bluecard"
              onClick={() => setSelectedProject(projects[0])}
              role="button"
              tabIndex={0}
            >
              <img
                src={getProjectThumbnail(projects[0])}
                onError={(e) => handleThumbnailFallback(e, projects[0])}
                onLoad={(e) => {
                  if (e.currentTarget.naturalWidth <= 120) handleThumbnailFallback(e, projects[0]);
                }}
                alt="Client Reels preview"
              />
              <span>01 / CLIENT REEL</span>
            </div>

            <div
              className="collage-card redcard"
              onClick={() => setShowreelOpen(true)}
              role="button"
              tabIndex={0}
            >
              <div className="eye-symbol">▶</div>
              <span>WATCH REEL</span>
            </div>

            <div className="collage-card personcard">
              <img src="/assets/divyanshu_portrait.jpg" alt="Divyanshu - Creative Editor" />
            </div>

            <div
              className="collage-card watchcard"
              onClick={() => setSelectedProject(fashionHighlight)}
              role="button"
              tabIndex={0}
            >
              <img
                src={getProjectThumbnail(fashionHighlight)}
                onError={(e) => handleThumbnailFallback(e, fashionHighlight)}
                onLoad={(e) => {
                  if (e.currentTarget.naturalWidth <= 120) handleThumbnailFallback(e, fashionHighlight);
                }}
                alt="Fashion Reels preview"
              />
              <span>FASHION 9:16</span>
            </div>

            <div
              className="collage-card green-card"
              onClick={() => setSelectedProject(campaignHighlight)}
              role="button"
              tabIndex={0}
            >
              <span className="green-mark">🗳️</span>
              <b>ELECTION<br />CAMPAIGNS</b>
            </div>

            <span className="cross cross1">＋</span>
            <span className="cross cross2">×</span>
            <span className="cross cross3">✳</span>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE WORK <ArrowDownRight size={13} /></span>
            <span>AVAILABLE FOR FREELANCE & FULL-TIME PROJECTS</span>
            <span>01 — 06 CATEGORIES</span>
          </div>
        </section>

        {/* Ticker / Marquee Banner */}
        <section className="ticker">
          <div>
            CLIENT REELS <i>✳</i> AI REELS <i>✳</i> WEDDING FILMS <i>✳</i> COLOR GRADING <i>✳</i> FASHION REELS <i>✳</i> COMMERCIALS <i>✳</i> 3D MOTION <i>✳</i>
          </div>
        </section>

        {/* Featured Video Showreel Highlight Section */}
        <section className="showreel-section" id="showreel">
          <div
            className="showreel-card"
            onMouseEnter={() => setShowreelPaused(true)}
            onMouseLeave={() => setShowreelPaused(false)}
          >
            <div className="showreel-content">
              <div className="showreel-slide-copy" key={currentSlide.id}>
                <span className="eyebrow">
                  <Sparkles size={12} /> FEATURED SHOWREEL · {currentSlide.tag}
                </span>
                <h2>{currentSlide.title}</h2>
                <p>{currentSlide.description}</p>
                <div className="showreel-actions">
                  <button
                    type="button"
                    className="blackpill large"
                    onClick={() => setSelectedProject(currentSlide)}
                  >
                    <Play size={16} fill="currentColor" /> PLAY SHOWREEL PREVIEW
                  </button>
                </div>
              </div>

              <div className="showreel-controls" aria-label="Showreel slide controls">
                <div className="showreel-dots" role="tablist" aria-label="Select featured video">
                  {showreelSlides.map((slide, index) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={index === activeSlide}
                      aria-label={`Slide ${index + 1}: ${slide.title}`}
                      className={index === activeSlide ? 'showreel-dot active' : 'showreel-dot'}
                      onClick={() => setActiveSlide(index)}
                    />
                  ))}
                </div>
                <div className="showreel-arrows">
                  <button
                    type="button"
                    className="showreel-nav-btn"
                    onClick={handlePrevSlide}
                    aria-label="Previous showreel video"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="showreel-nav-btn"
                    onClick={handleNextSlide}
                    aria-label="Next showreel video"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div
              key={currentSlide.id}
              className={`showreel-media ${currentSlide.aspectRatio === '9:16' ? 'is-vertical' : ''}`}
              onClick={() => setSelectedProject(currentSlide)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(currentSlide);
                }
              }}
              aria-label={`Play ${currentSlide.title}`}
            >
              {currentSlide.aspectRatio === '9:16' && (
                <img
                  src={getProjectThumbnail(currentSlide)}
                  onError={(e) => handleThumbnailFallback(e, currentSlide)}
                  onLoad={(e) => {
                    if (e.currentTarget.naturalWidth <= 120) handleThumbnailFallback(e, currentSlide);
                  }}
                  alt=""
                  aria-hidden="true"
                  className="showreel-backdrop"
                />
              )}
              <img
                src={getProjectThumbnail(currentSlide)}
                onError={(e) => handleThumbnailFallback(e, currentSlide)}
                onLoad={(e) => {
                  if (e.currentTarget.naturalWidth <= 120) handleThumbnailFallback(e, currentSlide);
                }}
                alt={currentSlide.title}
                className="showreel-main-img"
              />
              <span className="showreel-slide-badge">
                {String(activeSlide + 1).padStart(2, '0')} / {String(showreelSlides.length).padStart(2, '0')} · {currentSlide.aspectRatio}
              </span>
              <div className="play-overlay">
                <Play size={36} fill="white" />
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section with Category & Reel Sub-Filters */}
        <section className="project-section" id="projects">
          <div className="section-head">
            <div>
              <span className="eyebrow">01 / SELECTED VIDEO WORK</span>
              <h2>Video Projects <i>| across 6 categories</i></h2>
            </div>
            <div className="headnote">
              Real projects spanning Client, AI &amp; Wedding Reels,<br />Commercials, Fashion, and Wedding Films.
            </div>
          </div>

          <div className="toolbar">
            <div className="category-tabs">
              {projectCategories.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCategory(c);
                    if (c === 'Reels') setReelSubCategory('All Reels');
                  }}
                  className={category === c ? 'tab active' : 'tab'}
                >
                  {c}
                  {c === 'Reels' && <span className="tab-badge">CLIENT · AI · WEDDING</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Reels Sub-Category Filter Bar (Client, AI, Wedding) */}
          {category === 'Reels' && (
            <div className="sub-toolbar">
              <span className="sub-label">FILTER REELS:</span>
              <div className="category-tabs">
                {reelSubCategories.map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setReelSubCategory(sub)}
                    className={reelSubCategory === sub ? 'tab sub-tab active' : 'tab sub-tab'}
                  >
                    {sub === 'All Reels' ? 'All Reels' : `${sub} Reels`}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="project-grid">
            {displayedProjects.map((p) => (
              <article className={`project-card ${p.aspectRatio === '9:16' ? 'is-vertical' : ''}`} key={p.id}>
                <button className="thumb" onClick={() => setSelectedProject(p)}>
                  <img
                    src={getProjectThumbnail(p)}
                    onError={(e) => handleThumbnailFallback(e, p)}
                    onLoad={(e) => {
                      if (e.currentTarget.naturalWidth <= 120) handleThumbnailFallback(e, p);
                    }}
                    alt={p.title}
                    loading="lazy"
                  />
                  <span className="thumb-tag">{p.tag}</span>
                  <span className="ratio-tag">{p.aspectRatio}</span>
                  <span className="view-project">
                    WATCH VIDEO <ArrowUpRight size={13} />
                  </span>
                  <span className="grid-index">{String(p.id).padStart(2, '0')}</span>
                </button>

                <div className="card-foot">
                  <button className="project-name" onClick={() => setSelectedProject(p)}>
                    <b>{p.title}</b>
                    <small>{p.client} · {p.year}</small>
                  </button>
                  <button
                    className={saved.includes(p.id) ? 'heart saved' : 'heart'}
                    onClick={() => toggleSave(p.id)}
                    aria-label="Save project to bookmarks"
                  >
                    <Heart size={15} fill={saved.includes(p.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </article>
            ))}

            {displayedProjects.length === 0 && (
              <div className="empty">
                No video projects found in this category.
              </div>
            )}
          </div>

          <div className="project-end">
            <span>
              SHOWING {String(displayedProjects.length).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')} PROJECTS
              {saved.length > 0 && ` (${saved.length} BOOKMARKED)`}
            </span>
            <button
              onClick={() => {
                setCategory('All Projects');
                setReelSubCategory('All Reels');
              }}
            >
              RESET FILTERS <ArrowRight size={13} />
            </button>
          </div>
        </section>

        {/* About & Skills Section */}
        <section className="about" id="about">
          <div className="about-top">
            <span className="eyebrow">02 / ABOUT DIVYANSHU</span>
            <span>VIDEO EDITOR · CREATIVE DIRECTOR · VISUAL THINKER</span>
          </div>

          <div className="about-grid">
            <div>
              <h2>
                I make footage<br />
                look <i>impossible</i><br />
                to ignore.
              </h2>
              <div className="scribble">✳</div>
            </div>

            <div className="about-copy">
              <p className="lead">{profileInfo.bio}</p>
              <p>
                Whether it's an aggressive political campaign video that demands voter attention, a high-fashion 9:16 Instagram Reel, a cinematic wedding highlight, or a viral AI-generated concept reel, I engineer every frame for pacing, retention, and aesthetic mastery.
              </p>
              <div className="about-actions">
                <button className="outlinebtn" onClick={() => setContactOpen(true)}>
                  LET'S COLLABORATE <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="stats-bar">
            {profileInfo.stats.map((st) => (
              <div className="stat-item" key={st.label}>
                <b className="stat-value">{st.value}</b>
                <span className="stat-label">{st.label}</span>
              </div>
            ))}
          </div>

          {/* Skills Matrix */}
          <div className="skills-matrix">
            <span className="eyebrow">TECHNICAL & CREATIVE CAPABILITIES</span>
            <div className="skills-grid">
              {profileInfo.skills.map((group) => (
                <div key={group.category} className="skill-group">
                  <h3>{group.category}</h3>
                  <div className="skill-tags">
                    {group.items.map((item) => (
                      <span key={item} className="skill-chip">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact" id="contact">
          <div className="contact-deco">
            CREATE<br />
            <i>IMPACT</i><br />
            NOW.
          </div>

          <span className="eyebrow">03 / READY TO START A PROJECT?</span>
          <h2>
            Let's create<br />
            <i>something extraordinary.</i>
          </h2>

          <p>
            Have a brand campaign, an AI Reel idea, a wedding film, or commercial content that needs top-tier post-production? Reach out and let's bring it to life.
          </p>

          <div className="contact-actions-row">
            <button className="blackpill large" onClick={() => setContactOpen(true)}>
              START A CONVERSATION <ArrowUpRight size={15} />
            </button>
            <a
              href={`mailto:${profileInfo.email}`}
              className="email-direct-btn"
            >
              <Mail size={14} /> {profileInfo.email}
            </a>
          </div>

          <div className="social-links-bar">
            <a href={profileInfo.socials.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={15} /> LinkedIn
            </a>
            <a href={profileInfo.socials.youtube} target="_blank" rel="noopener noreferrer">
              <Youtube size={15} /> YouTube
            </a>
            <a href={profileInfo.socials.instagram} target="_blank" rel="noopener noreferrer">
              <Instagram size={15} /> Instagram
            </a>
          </div>

          <div className="contact-bottom">
            <span>GOOD IDEAS START WITH A HELLO.</span>
            <a href={`mailto:${profileInfo.email}`}>{profileInfo.email.toUpperCase()}</a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a className="wordmark" href="#home">
          <span className="mark">◈</span>
          <b>DIVYANSHU</b>
        </a>
        <span>CREATIVE VIDEO EDITOR & POST-PRODUCTION / 2026</span>
        <div>
          <a href="#projects">PROJECTS</a>
          <a href="#about">ABOUT</a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              setContactOpen(true);
            }}
          >
            CONTACT ↗
          </a>
        </div>
        <small>© 2026 DIVYANSHU · CRAFTED WITH PRECISION & INTENTION</small>
      </footer>

      {/* Video Modal Popup */}
      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDiscuss={handleDiscussProject}
      />

      {/* Contact & Inquiry Modal */}
      {contactOpen && (
        <div className="overlay" onClick={() => setContactOpen(false)}>
          <div className="contact-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <button className="close" onClick={() => setContactOpen(false)}>
              <X size={18} />
            </button>

            {sent ? (
              <>
                <span className="eyebrow">INQUIRY SENT</span>
                <h2>Thank you for reaching out!</h2>
                <p>Your project details have been sent directly to Divyanshu. We will connect with you shortly.</p>
                <button
                  className="blackpill"
                  onClick={() => {
                    setContactOpen(false);
                    setSent(false);
                    setSenderName('');
                    setSenderEmail('');
                    setSenderPhone('');
                    setProjectNotes('');
                  }}
                >
                  CLOSE <Check size={13} />
                </button>
              </>
            ) : (
              <>
                <span className="eyebrow">WORK WITH DIVYANSHU</span>
                <h2>
                  Tell me about<br />
                  <i>your project.</i>
                </h2>

                <form onSubmit={handleInquirySubmit}>
                  <label>
                    YOUR NAME
                    <input
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Full Name"
                    />
                  </label>

                  <label>
                    YOUR EMAIL
                    <input
                      required
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </label>

                  <label>
                    YOUR PHONE NUMBER
                    <input
                      required
                      type="tel"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                    />
                  </label>

                  <label>
                    PROJECT CATEGORY
                    <select
                      value={inquiryCategory}
                      onChange={(e) => setInquiryCategory(e.target.value)}
                      className="modal-select"
                    >
                      {projectCategories.filter((c) => c !== 'All Projects').map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    PROJECT NOTES & REQUIREMENTS
                    <textarea
                      required
                      value={projectNotes}
                      onChange={(e) => setProjectNotes(e.target.value)}
                      placeholder="Briefly describe the video style, timeline, and goals..."
                      rows={3}
                    />
                  </label>

                  <button className="blackpill" type="submit" disabled={sending}>
                    {sending ? 'SENDING...' : 'SEND INQUIRY'} <ArrowUpRight size={13} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;