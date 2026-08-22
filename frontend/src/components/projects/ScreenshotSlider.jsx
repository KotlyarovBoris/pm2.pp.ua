import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from "lucide-react";
import { useEffect, useState } from "react";
import content from "../../data/content.json";

function Lightbox({ project, screenshot, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const imageUrl = project.screenshots[screenshot];
  return (
    <div
      className="screenshot-lightbox"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <button
        className="lightbox-close"
        type="button"
        onClick={onClose}
        aria-label={content.gallery.close}
      >
        <X size={22} />
      </button>
      <div
        className="lightbox-placeholder"
        style={{ "--project-accent": project.accent }}
        onClick={(event) => event.stopPropagation()}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`${project.name}: ${content.gallery.screen.replace("{number}", screenshot + 1)}`}
          />
        ) : (
          <>
            <ImageIcon size={72} strokeWidth={1.2} />
            <strong>{project.name}</strong>
            <span>
              {content.gallery.screenshot.replace("{number}", screenshot + 1)}
            </span>
            <small>{content.gallery.placeholder}</small>
          </>
        )}
      </div>
    </div>
  );
}

function ScreenshotSlot({ project, index, onOpen }) {
  const imageUrl = project.screenshots[index];
  return (
    <button
      className={`detail-screenshot ${imageUrl ? "has-image" : ""}`}
      type="button"
      onClick={() => onOpen(index)}
      aria-label={content.gallery.zoom.replace("{number}", index + 1)}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={`${project.name}: ${content.gallery.screen.replace("{number}", index + 1)}`}
        />
      ) : (
        <>
          <ImageIcon size={34} strokeWidth={1.2} />
          <figcaption>
            {content.gallery.screen.replace("{number}", index + 1)}
          </figcaption>
          <span>{content.gallery.placeholder}</span>
        </>
      )}
    </button>
  );
}

export function ScreenshotSlider({ project }) {
  const slideCount = project.screenshots.length;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);
  if (slideCount === 0) return null;
  const slideIndexes = Array.from(
    { length: 3 },
    (_, offset) => (currentSlide + offset) % slideCount,
  );
  const move = (direction) =>
    setCurrentSlide(
      (current) => (current + direction + slideCount) % slideCount,
    );

  return (
    <>
      <div className="detail-gallery">
        <div className="gallery-slider">
          <button
            className="gallery-arrow"
            type="button"
            onClick={() => move(-1)}
            aria-label={content.gallery.previous}
          >
            <ChevronLeft size={22} />
          </button>
          <div className="gallery-slides">
            {slideIndexes.map((index) => (
              <ScreenshotSlot
                key={index}
                project={project}
                index={index}
                onOpen={setSelectedScreenshot}
              />
            ))}
          </div>
          <button
            className="gallery-arrow"
            type="button"
            onClick={() => move(1)}
            aria-label={content.gallery.next}
          >
            <ChevronRight size={22} />
          </button>
        </div>
        <div className="gallery-dots" aria-label={content.gallery.choose}>
          {Array.from({ length: slideCount }, (_, index) => (
            <button
              className={index === currentSlide ? "active" : ""}
              key={index}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={content.gallery.show.replace("{number}", index + 1)}
              aria-current={index === currentSlide ? "true" : undefined}
            />
          ))}
        </div>
      </div>
      {selectedScreenshot !== null && (
        <Lightbox
          project={project}
          screenshot={selectedScreenshot}
          onClose={() => setSelectedScreenshot(null)}
        />
      )}
    </>
  );
}
