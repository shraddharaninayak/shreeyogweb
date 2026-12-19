import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { TESTIMONIALS } from '../data/testimonials.js';
import useBodyScrollLock from '../hooks/useBodyScrollLock';
import useEscapeKey from '../hooks/useEscapeKey';

const AUTO_MS = 6000;

/**
 * Testimonial video slider (auto-advancing) and its fullscreen video player modal.
 * The modal is portalled to the end of <body>, where the original markup had it, so
 * stacking order against the other overlays is unchanged.
 */
export default function Testimonials() {
  const total = TESTIMONIALS.length;
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(null); // index of the testimonial in the modal
  const [restartKey, setRestartKey] = useState(0);
  const videoRef = useRef(null);

  const modalOpen = playing !== null;
  useBodyScrollLock(modalOpen);

  // Auto-advance; paused while hovering the section or while the video modal is open.
  // `restartKey` restarts the interval after every manual navigation.
  useEffect(() => {
    if (total <= 1 || hovered || modalOpen) return undefined;
    const id = setInterval(() => setCurrent((c) => (c + 1) % total), AUTO_MS);
    return () => clearInterval(id);
  }, [total, hovered, modalOpen, restartKey]);

  const goTo = useCallback((index) => {
    if (total === 0) return;
    if (videoRef.current && !videoRef.current.paused) videoRef.current.pause();
    setCurrent(((index % total) + total) % total);
    setRestartKey((k) => k + 1);
  }, [total]);

  const openVideo = (index) => {
    const item = TESTIMONIALS[index];
    const video = videoRef.current;
    if (!item || !video) return;
    video.pause();
    const canWebm = video.canPlayType('video/webm; codecs="vp9, opus"') !== '';
    const encodedSrc = encodeURI(canWebm ? item.videoSrc : item.videoSrc.replace(/\.webm$/, '.mp4'));
    if (video.getAttribute('src') !== encodedSrc) {
      video.setAttribute('src', encodedSrc);
      video.load();
    }
    if (item.thumbnail) video.setAttribute('poster', item.thumbnail);
    else video.removeAttribute('poster');
    video.muted = false;
    video.currentTime = 0;
    setPlaying(index);
    const p = video.play();
    if (p && typeof p.catch === 'function') p.catch(() => {}); // controls stay visible if autoplay is blocked
  };

  const closeVideo = useCallback(() => {
    if (videoRef.current) videoRef.current.pause();
    setPlaying(null);
  }, []);
  useEscapeKey(closeVideo);

  const item = modalOpen ? TESTIMONIALS[playing] : null;

  return (
    <>
      <section
        className="testimonials"
        id="testimonials"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="testimonials__bg" aria-hidden="true">
          <div className="testimonials__arch-bg" style={{ backgroundImage: "url('/images/services-luxury-balcony@2x.jpg')" }}></div>
          <div className="testimonials__foliage-glow" style={{ backgroundImage: "url('/images/services-luxury-balcony@2x.jpg')" }}></div>
          <div className="testimonials__overlay"></div>
        </div>
        <div className="testimonials__shell">
          <button type="button" className="testimonials__nav testimonials__nav--prev" id="testimonialPrev" aria-label="Previous client testimonial" onClick={() => goTo(current - 1)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <div className="testimonials__container">
            <div className="testimonials__slider" id="testimonialsSlider">
              <div className="testimonials__track" id="testimonialsTrack" style={{ transform: `translateX(${-current * 100}%)` }}>
                {TESTIMONIALS.map((t, i) => {
                  const avatarPos = t.avatarPosition || 'center 24%';
                  const thumbPos = t.bgPosition || 'center 42%';
                  const cleanQuote = t.quote ? t.quote.replace(/^"+|"+$/g, '').trim() : '';
                  return (
                    <div className="testimonial-slide" key={t.videoSrc}>
                      <div className="testimonial-slide__grid">
                        <div className="testimonial-slide__media-wrap">
                          <button type="button" className="testimonial-video-card" data-play-index={i} aria-label={`Play video testimonial by ${t.name}`} onClick={() => openVideo(i)}>
                            <img decoding="async" loading="lazy" src={t.thumbnail} alt={`${t.name} Video Testimonial Preview`} className="testimonial-video-card__thumb" style={{ objectPosition: thumbPos }} />
                            <span className="testimonial-video-card__scrim" aria-hidden="true"></span>
                            <span className="testimonial-play-btn" aria-hidden="true">
                              <svg className="testimonial-play-btn__icon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                                <polygon points="6 4 20 12 6 20 6 4"></polygon>
                              </svg>
                            </span>
                          </button>
                        </div>
                        <div className="testimonial-slide__content">
                          <div className="testimonial-eyebrow-row">
                            <span className="testimonial-eyebrow">HAPPY CLIENTS</span>
                            <span className="testimonial-eyebrow-line" aria-hidden="true"></span>
                          </div>
                          <h2 className="testimonial-heading">Client Experiences</h2>
                          <p className="testimonial-subheading">Real Stories from Our Homeowners</p>
                          {cleanQuote && (
                            <div className="testimonial-slide__quote-wrap">
                              <blockquote className="testimonial-slide__quote">
                                <span className="testimonial-quote-mark testimonial-quote-mark--open" aria-hidden="true">&ldquo;</span>{cleanQuote}<span className="testimonial-quote-mark testimonial-quote-mark--close" aria-hidden="true">&rdquo;</span>
                              </blockquote>
                            </div>
                          )}
                          <div className="testimonial-slide__profile">
                            <div className="testimonial-slide__avatar" aria-hidden="true">
                              {t.thumbnail ? (
                                <img decoding="async" loading="lazy" src={t.thumbnail} alt={t.name} style={{ objectPosition: avatarPos }} />
                              ) : (
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--color-sand)" strokeWidth="1.2">
                                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                                  <circle cx="12" cy="7" r="4" />
                                </svg>
                              )}
                            </div>
                            <span className="testimonial-slide__divider" aria-hidden="true"></span>
                            <div className="testimonial-slide__client-info">
                              <p className="testimonial-slide__name">{t.name}</p>
                              {t.project && <p className="testimonial-slide__project">{t.project}</p>}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <button type="button" className="testimonials__nav testimonials__nav--next" id="testimonialNext" aria-label="Next client testimonial" onClick={() => goTo(current + 1)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
        <div className="testimonials__dots" id="testimonialDots" aria-label="Choose testimonial slide">
          {TESTIMONIALS.map((t, i) => (
            <button type="button" key={t.videoSrc} className={`testimonials__dot${i === current ? ' active' : ''}`} aria-label={`Go to testimonial ${i + 1}`} onClick={() => goTo(i)}></button>
          ))}
        </div>
      </section>

      {createPortal(
      <div className={`testimonial-video-modal${modalOpen ? ' open' : ''}`} id="testimonialVideoModal" aria-hidden={!modalOpen} role="dialog" aria-modal="true" aria-labelledby="videoModalClientName">
        <div className="testimonial-video-modal__backdrop" id="videoModalBackdrop" onClick={closeVideo}></div>
        <div className="testimonial-video-modal__dialog">
          <button type="button" className="testimonial-video-modal__close" id="videoModalClose" aria-label="Close testimonial video" onClick={closeVideo}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <div className="testimonial-video-modal__player-wrap">
            <video id="testimonialModalVideo" className="testimonial-video-modal__video" controls playsInline preload="none" ref={videoRef}></video>
          </div>
          <div className="testimonial-video-modal__meta">
            <p className="testimonial-video-modal__client" id="videoModalClientName">{item ? item.name : ''}</p>
            <p className="testimonial-video-modal__project" id="videoModalProjectName" style={item ? { display: item.project ? 'block' : 'none' } : undefined}>{item ? item.project : ''}</p>
          </div>
        </div>
      </div>,
      document.body,
      )}
    </>
  );
}
