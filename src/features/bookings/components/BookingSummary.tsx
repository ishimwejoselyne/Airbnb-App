type BookingSummaryProps = {
  nights: number;
  pricePerNight: number;
  total: number;
};

const BookingSummary = ({ nights, pricePerNight, total }: BookingSummaryProps) => {
  return (
    <div className="detailBookingSummary" aria-label="Price summary">
      <span>
        ${pricePerNight} × {nights} nights
      </span>
      <span>${total}</span>
    </div>
  );
};

export default BookingSummary;
