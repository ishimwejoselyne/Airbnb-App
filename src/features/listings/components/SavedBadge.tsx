type SavedBadgeProps = {
  count: number;
};

const SavedBadge = ({ count }: SavedBadgeProps) => {
  return (
    <div className="savedBadge" aria-label={`${count} saved listings`}>
      {count} {count === 1 ? "saved" : "saved"}
    </div>
  );
};

export default SavedBadge;
