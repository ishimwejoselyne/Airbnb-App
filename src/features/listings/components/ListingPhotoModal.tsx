import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";

type ListingPhotoModalProps = {
  open: boolean;
  title: string;
  images: string[];
  startIndex: number;
  onClose: () => void;
};

const ListingPhotoModal = ({
  open,
  title,
  images,
  startIndex,
  onClose,
}: ListingPhotoModalProps) => {
  const initialIndex =
    images.length <= 0
      ? 0
      : Math.min(startIndex, Math.max(0, images.length - 1));
  const [active, setActive] = useState(initialIndex);

  const go = useCallback(
    (delta: number) => {
      setActive((current) => {
        const next = current + delta;

        if (next < 0) return images.length - 1;
        if (next >= images.length) return 0;

        return next;
      });
    },
    [images.length]
  );

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowLeft") {
        go(-1);
      }

      if (event.key === "ArrowRight") {
        go(1);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [go, onClose, open]);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  if (!open || images.length === 0) {
    return null;
  }

  const current = images[active] ?? images[0];

  return createPortal(
    <div className="listingPhotoModalRoot" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        className="listingPhotoModalBackdrop"
        aria-label="Close gallery"
        onClick={onClose}
      />

      <div className="listingPhotoModalPanel">
        <header className="listingPhotoModalHeader">
          <p className="listingPhotoModalTitle">{title}</p>
          <button type="button" className="listingPhotoModalClose" onClick={onClose} aria-label="Close">
            <FaTimes aria-hidden="true" />
          </button>
        </header>

        <div className="listingPhotoModalStage">
          <button
            type="button"
            className="listingPhotoModalNav listingPhotoModalNavPrev"
            onClick={() => go(-1)}
            aria-label="Previous photo"
          >
            <FaChevronLeft aria-hidden="true" />
          </button>

          <div className="listingPhotoModalFrame">
            <img src={current} alt="" />
          </div>

          <button
            type="button"
            className="listingPhotoModalNav listingPhotoModalNavNext"
            onClick={() => go(1)}
            aria-label="Next photo"
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>

        <p className="listingPhotoModalCounter">
          {active + 1} / {images.length}
        </p>

        <ul className="listingPhotoModalFilmstrip">
          {images.map((src, index) => (
            <li key={`${src}-${index}`}>
              <button
                type="button"
                className={
                  index === active
                    ? "listingPhotoModalThumb listingPhotoModalThumbActive"
                    : "listingPhotoModalThumb"
                }
                onClick={() => setActive(index)}
                aria-label={`Photo ${index + 1}`}
                aria-pressed={index === active}
              >
                <img src={src} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body
  );
};

export default ListingPhotoModal;
