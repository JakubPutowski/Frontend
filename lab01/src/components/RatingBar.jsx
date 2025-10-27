function RatingBar({ rate }) {
  return (
    <div style={{ fontSize: "2rem" }}>
      {[...Array(10)].map((_, i) =>
        i < rate ? (
          <span key={i} style={{ color: "#FFC107" }}>
            ★
          </span>
        ) : (
          <span key={i} style={{ color: "#CCCCCC" }}>
            ☆
          </span>
        )
      )}
    </div>
  );
}

export default RatingBar;
