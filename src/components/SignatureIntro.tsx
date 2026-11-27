import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './SignatureIntro.module.css';

/**
 * Letter bounding regions traced over the actual signature image.
 * Each region is a clip-path polygon that isolates one letter/stroke group.
 * The signature image is displayed 8 times, each clipped to its letter region,
 * and revealed sequentially with GPU-accelerated opacity animation.
 *
 * Coordinates are percentages of the image dimensions (810×380).
 */
const LETTER_REGIONS = [
  {
    name: 'B-slash',
    clipPath: 'polygon(0% 95%, 0% 68%, 12% 50%, 30% 12%, 42% 0%, 48% 0%, 36% 15%, 16% 55%, 14% 70%, 6% 95%)',
    start: 0.4,
    dur: 0.35,
  },
  {
    name: 'B-body',
    clipPath: 'polygon(14% 5%, 38% 5%, 38% 66%, 14% 66%)',
    start: 0.70,
    dur: 0.35,
  },
  {
    name: 'h',
    clipPath: 'polygon(24% 26%, 40% 26%, 40% 60%, 24% 60%)',
    start: 1.0,
    dur: 0.25,
  },
  {
    name: 'a',
    clipPath: 'polygon(33% 38%, 46% 38%, 46% 60%, 33% 60%)',
    start: 1.20,
    dur: 0.20,
  },
  {
    name: 'vy-tail',
    clipPath: 'polygon(37% 33%, 54% 33%, 54% 92%, 37% 92%)',
    start: 1.35,
    dur: 0.45,
  },
  {
    name: 'underline',
    clipPath: 'polygon(0% 65%, 56% 65%, 56% 92%, 0% 92%)',
    start: 1.75,
    dur: 0.25,
  },
  {
    name: 'P',
    clipPath: 'polygon(52% 16%, 67% 16%, 67% 70%, 52% 70%)',
    start: 2.10,
    dur: 0.30,
  },
  {
    name: 'atel-flourish',
    clipPath: 'polygon(57% 14%, 100% 14%, 100% 62%, 57% 62%)',
    start: 2.30,
    dur: 0.40,
  },
];

const TAGLINE_DELAY = 2500;
const DISMISS_DELAY = 3500;
const SESSION_KEY = 'portfolio_signature_seen';

const shouldShowIntro = (): boolean => {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return true;
  }
};

const SignatureIntro: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(shouldShowIntro);
  const [showTagline, setShowTagline] = useState(false);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setIsVisible(false);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const taglineTimer = setTimeout(() => setShowTagline(true), TAGLINE_DELAY);
    const dismissTimer = setTimeout(dismiss, DISMISS_DELAY);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === ' ' || event.key === 'Enter') {
        dismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(taglineTimer);
      clearTimeout(dismissTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVisible, dismiss]);

  const signatureUrl = `${import.meta.env.BASE_URL}signature.png`;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: 'blur(14px)',
            transition: { duration: 0.85, ease: [0.4, 0, 0.2, 1] },
          }}
          key="signature-intro"
        >
          <div className={styles.signatureContainer}>
            <div className={styles.signatureFrame}>
              {LETTER_REGIONS.map((region) => (
                <motion.div
                  key={region.name}
                  className={styles.letterRegion}
                  style={{ clipPath: region.clipPath }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: region.start,
                    duration: region.dur,
                    ease: 'easeOut',
                  }}
                >
                  <img
                    src={signatureUrl}
                    alt=""
                    className={styles.signatureImage}
                    draggable={false}
                  />
                </motion.div>
              ))}
            </div>

            <span
              className={`${styles.tagline} ${showTagline ? styles.taglineVisible : ''}`}
            >
              Software Engineer &amp; Security Analyst
            </span>
          </div>

          <button
            type="button"
            onClick={dismiss}
            className={styles.skipButton}
            aria-label="Skip intro animation"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SignatureIntro;
