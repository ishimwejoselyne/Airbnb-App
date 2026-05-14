import { FaTh } from "react-icons/fa";

type ListingPhotoGalleryProps = {
  images: string[];
  title: string;
  onOpenGallery: (startIndex: number) => void;
};

const ListingPhotoGallery = ({
  images,
  title,
  onOpenGallery,
}: ListingPhotoGalleryProps) => {
  const main = images[0] ?? "";
  const thumbs = images.slice(1, 5);
  const paddedThumbs = [...thumbs];

  while (paddedThumbs.length < 4) {
    paddedThumbs.push(main);
  }

  return (
    <div className="detailPhotoGridWrap">
      <div className="detailPhotoGrid" aria-label={`Photos of ${title}`}>
        <button
          type="button"
          className="detailPhotoMainCell"
          onClick={() => onOpenGallery(0)}
          aria-label="Open main photo"
        >
          <img src={main} alt="" loading="eager" decoding="async" />
        </button>

        {paddedThumbs.map((src, index) => {
          const isLast = index === 3;
          const photoIndex = index + 1;

          if (isLast) {
            return (
              <div
                key={`${src}-${index}`}
                className="detailPhotoThumbCell detailPhotoThumbLast"
              >
                <button
                  type="button"
                  className="detailPhotoThumbHit"
                  onClick={() => onOpenGallery(photoIndex)}
                  aria-label={`Open photo ${photoIndex + 1}`}
                >
                  <img src={src} alt="" loading="lazy" decoding="async" />
                </button>
                <button
                  type="button"
                  className="detailShowAllPhotosBtn"
                  onClick={() => onOpenGallery(0)}
                  aria-label="Show all photos"
                >
                  <FaTh aria-hidden="true" />
                  Show all photos
                </button>
              </div>
            );
          }

          return (
            <button
              key={`${src}-${index}`}
              type="button"
              className="detailPhotoThumbCell"
              onClick={() => onOpenGallery(photoIndex)}
              aria-label={`Open photo ${photoIndex + 1}`}
            >
              <img src={src} alt="" loading="lazy" decoding="async" />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ListingPhotoGallery;
