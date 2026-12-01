import React, { useEffect, useRef } from 'react';
import { X, Play, Tag, User, ExternalLink, Sparkles } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface VideoModalProps {
  project: Project | null;
  onClose: () => void;
  onDiscuss?: (project: Project) => void;
}

declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function extractYouTubeId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:embed\/|shorts\/|watch\?v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export function getProjectThumbnail(project: Project): string {
  const ytId = extractYouTubeId(project.embedUrl || project.videoUrl);
  if (ytId) {
    return `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`;
  }
  return project.image;
}

export function handleThumbnailFallback(
  e: React.SyntheticEvent<HTMLImageElement, Event>,
  project: Project
) {
  const img = e.currentTarget;
  const ytId = extractYouTubeId(project.embedUrl || project.videoUrl);
  if (!ytId) return;

  if (img.src.includes('maxresdefault.jpg')) {
    img.src = `https://i.ytimg.com/vi/${ytId}/sddefault.jpg`;
  } else if (img.src.includes('sddefault.jpg')) {
    img.src = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
  }
}

export const VideoModal: React.FC<VideoModalProps> = ({ project, onClose, onDiscuss }) => {
  const playerHostRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<any>(null);

  const ytId = project ? extractYouTubeId(project.embedUrl || project.videoUrl) : null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  useEffect(() => {
    if (!project || !ytId || !playerHostRef.current) return;

    let destroyed = false;

    const initPlayer = () => {
      if (destroyed || !playerHostRef.current || !window.YT?.Player) return;

      playerHostRef.current.innerHTML = '';
      const targetEl = document.createElement('div');
      playerHostRef.current.appendChild(targetEl);

      ytPlayerRef.current = new window.YT.Player(targetEl, {
        videoId: ytId,
        width: '100%',
        height: '100%',
        playerVars: {
          autoplay: 1,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          vq: 'hd1080'
        },
        events: {
          onReady: (event: any) => {
            try {
              event.target.setPlaybackQualityRange?.('hd720', 'hd1080');
              event.target.setPlaybackQuality?.('hd1080');
              event.target.playVideo?.();
            } catch {
              // Ignore if player restricts quality override
            }
          },
          onStateChange: (event: any) => {
            if (event.data === 1) {
              try {
                event.target.setPlaybackQualityRange?.('hd720', 'hd1080');
                event.target.setPlaybackQuality?.('hd1080');
              } catch {
                // Fallback to YouTube adaptive bitrate on very low network
              }
            }
          }
        }
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.body.appendChild(tag);
      }
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };
    }

    return () => {
      destroyed = true;
      try {
        ytPlayerRef.current?.destroy?.();
      } catch {
        // Ignore cleanup errors
      }
      ytPlayerRef.current = null;
    };
  }, [project, ytId]);

  if (!project) return null;

  const thumbnailSrc = getProjectThumbnail(project);

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="modal-grid">
          {/* Video Player Container */}
          <div className={`video-player-container ${project.aspectRatio === '9:16' ? 'vertical-reel' : 'widescreen'}`}>
            {ytId ? (
              <div ref={playerHostRef} className="iframe-element" />
            ) : project.videoUrl ? (
              <video
                src={project.videoUrl}
                controls
                autoPlay
                playsInline
                poster={thumbnailSrc}
                className="video-element"
              >
                Your browser does not support HTML5 video.
              </video>
            ) : project.embedUrl ? (
              <iframe
                src={project.embedUrl}
                title={project.title}
                className="iframe-element"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="video-fallback">
                <img src={thumbnailSrc} alt={project.title} className="fallback-image" />
                <div className="fallback-badge">
                  <Play size={24} fill="currentColor" />
                  <span>PREVIEW MODE</span>
                </div>
              </div>
            )}
            <div className="video-meta-badge">
              <span>{project.aspectRatio} FORMAT</span>
            </div>
          </div>

          {/* Project Details Sidebar */}
          <aside className="modal-details">
            <div className="details-header">
              <span className="category-pill"><Sparkles size={11} /> {project.category}</span>
              <span className="year-pill">{project.year}</span>
            </div>

            <h2 className="modal-title">{project.title}</h2>
            <p className="modal-description">{project.description}</p>

            <div className="meta-list">
              <div className="meta-item">
                <span className="meta-label"><User size={12} /> CLIENT / BRAND</span>
                <span className="meta-value">{project.client}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label"><Tag size={12} /> TAGS</span>
                <span className="meta-value">{project.tag}</span>
              </div>
            </div>

            <div className="tools-section">
              <span className="tools-title">EDITING & POST-PRODUCTION TOOLS</span>
              <div className="tools-tags">
                {project.tools.map((tool) => (
                  <span key={tool} className="tool-chip">{tool}</span>
                ))}
              </div>
            </div>

            <div className="modal-actions">
              {onDiscuss && (
                <button
                  className="primary-action-btn"
                  onClick={() => {
                    onClose();
                    onDiscuss(project);
                  }}
                >
                  DISCUSS THIS PROJECT <ExternalLink size={13} />
                </button>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};