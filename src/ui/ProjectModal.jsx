import { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaXmark } from "react-icons/fa6";

function ProjectModal({ project, onClose }) {
  const { name, images } = project;
  const total = images.length;

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const touchStartX = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const goTo = (index) => setCurrentIndex((index + total) % total);
  const next = () => goTo(currentIndex + 1);
  const prev = () => goTo(currentIndex - 1);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setCurrentIndex((index) => (index + 1) % total);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setCurrentIndex((index) => (index - 1 + total) % total);
      }
    };

    dialog?.addEventListener("keydown", handleKeyDown);
    return () => dialog?.removeEventListener("keydown", handleKeyDown);
  }, [total]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) onClose();
  };

  const handleCancel = (event) => {
    event.preventDefault();
    onClose();
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) {
      if (delta < 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      onClick={handleBackdropClick}
      onCancel={handleCancel}
      aria-label={`Capturas de ${name}`}
    >
      <div className="project-modal-content">
        <header className="project-modal-header">
          <h3>{name}</h3>
          <button
            ref={closeButtonRef}
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Cerrar galería"
          >
            <FaXmark aria-hidden="true" />
          </button>
        </header>

        <div
          className="project-modal-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <img
            key={currentIndex}
            className="project-modal-image"
            src={images[currentIndex].src}
            alt={images[currentIndex].alt}
          />
          {total > 1 && (
            <>
              <button
                type="button"
                className="project-modal-nav prev"
                onClick={prev}
                aria-label="Imagen anterior"
              >
                <FaChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                className="project-modal-nav next"
                onClick={next}
                aria-label="Imagen siguiente"
              >
                <FaChevronRight aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <footer className="project-modal-footer">
          <p className="project-modal-caption">{images[currentIndex].alt}</p>
          <div className="project-modal-controls">
            <span className="project-modal-counter" aria-live="polite">
              {currentIndex + 1} / {total}
            </span>
            <div className="project-modal-dots">
              {images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  className={`project-modal-dot${index === currentIndex ? " active" : ""}`}
                  onClick={() => goTo(index)}
                  aria-label={`Ver imagen ${index + 1} de ${total}`}
                  aria-current={index === currentIndex ? "true" : undefined}
                />
              ))}
            </div>
          </div>
        </footer>
      </div>
    </dialog>
  );
}

export default ProjectModal;
