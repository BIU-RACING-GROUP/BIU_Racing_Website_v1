import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { mediaItems } from "../data/media.js";

const count = mediaItems.length;
const COPIES = [0, 1, 2]; // enough to fill very wide screens while it loops

// A slow, endless strip of photo cards. Clicking one stops the strip and opens
// the photo large; closing it lets the strip carry on.
export default function PhotoStrip({ className = "", arrows = false }) {
  const trackRef = useRef(null);
  const glide = useRef({ left: 0, frame: 0 });
  const [open, setOpen] = useState(null);
  const isOpen = open !== null;
  const item = isOpen ? mediaItems[open] : null;

  function step(by) {
    setOpen((i) => (i + by + count) % count);
  }

  // Moves the strip by one card (1 = towards the next photo) by winding its CSS
  // animation back or forward, so it carries on from the new spot.
  function slide(by) {
    const track = trackRef.current;
    const animation = track.getAnimations()[0];
    if (!animation) {
      // reduced motion: the strip stands still and can be scrolled
      track.parentElement.scrollBy({ left: by * track.firstElementChild.offsetWidth });
      return;
    }
    const { duration } = animation.effect.getComputedTiming();
    const g = glide.current;
    g.left -= (by * duration) / count;
    if (g.frame) return; // already gliding: just go further
    let last = performance.now();
    function tick(now) {
      const move = Math.abs(g.left) < 20 ? g.left : g.left * (1 - Math.exp((last - now) / 140));
      last = now;
      g.left -= move;
      animation.currentTime = (((animation.currentTime + move) % duration) + duration) % duration;
      g.frame = g.left ? requestAnimationFrame(tick) : 0;
    }
    g.frame = requestAnimationFrame(tick);
  }

  useEffect(() => {
    const g = glide.current;
    return () => {
      cancelAnimationFrame(g.frame);
      g.frame = 0;
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    function onKey(e) {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  return (
    <div className="strip-wrap">
      <div className={`strip ${className}${isOpen ? " stopped" : ""}`}>
        <div className="strip-track" ref={trackRef}>
          {COPIES.map((copy) =>
            mediaItems.map((m, i) => (
              <button
                type="button"
                className="strip-card"
                key={`${copy}-${m.src}`}
                onClick={() => setOpen(i)}
                aria-label={`Enlarge photo: ${m.alt}`}
                aria-hidden={copy > 0 || undefined}
                tabIndex={copy > 0 ? -1 : undefined}
              >
                <img src={m.src} alt={copy > 0 ? "" : m.alt} />
              </button>
            ))
          )}
        </div>
      </div>

      {arrows &&
        [-1, 1].map((by) => (
          <button
            type="button"
            key={by}
            className={`strip-arrow ${by < 0 ? "strip-prev" : "strip-next"}`}
            onClick={() => slide(by)}
            aria-label={by < 0 ? "Previous photos" : "Next photos"}
          >
            {by < 0 ? "←" : "→"}
          </button>
        ))}

      {item &&
        createPortal(
          <div
            className="p-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={item.alt}
            onClick={() => setOpen(null)}
          >
            <figure onClick={(e) => e.stopPropagation()}>
              <img key={item.src} src={item.src} alt={item.alt} />
              <figcaption>{item.alt}</figcaption>
            </figure>
            <button
              type="button"
              className="p-lightbox-close"
              autoFocus
              onClick={() => setOpen(null)}
              aria-label="Close photo"
            >
              ✕
            </button>
            {[-1, 1].map((by) => (
              <button
                type="button"
                key={by}
                className={by < 0 ? "p-lightbox-prev" : "p-lightbox-next"}
                onClick={(e) => {
                  e.stopPropagation();
                  step(by);
                }}
                aria-label={by < 0 ? "Previous photo" : "Next photo"}
              >
                {by < 0 ? "←" : "→"}
              </button>
            ))}
          </div>,
          document.body
        )}
    </div>
  );
}
