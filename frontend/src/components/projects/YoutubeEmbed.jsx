import { X, Play } from "lucide-react";
import { useEffect, useState } from "react";

function getVideoId(videoUrl) {
  const [protocol, empty, host, videoId] = videoUrl.split("/");

  switch (host) {
    case "youtu.be":
      return videoId;
      break;
    case "www.youtube.com":
      return videoId.split("watch?v=")[1];
      break;
    default:
      return null;
  }
}

function YoutubePlayer({ project, content, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!project) {
    return null;
  }

  const videoId = getVideoId(project.videoUrl);
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;

  return (
    <div
      className="video-lightbox"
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
        <iframe
          src={embedUrl}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export function YoutubeEmbed({ project, content }) {
  const [isShow, setIsShow] = useState(false);

  if (!project) return null;

  return (
    <>
      {project.videoUrl && (
        <button
          className="button button-ghost button-large"
          type="button"
          disabled={!project.videoUrl}
          onClick={() => setIsShow(true)}
        >
          <Play size={16} /> {content.projectPage.videoReview}
        </button>
      )}
      {isShow && (
        <YoutubePlayer
          project={project}
          content={content}
          onClose={() => setIsShow(false)}
        />
      )}
    </>
  );
}
