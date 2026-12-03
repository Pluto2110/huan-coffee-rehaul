function Rating({ value, text, color }) {
  return (
    <div className="rating" style={{ color: color }}>
     {[1, 2, 3, 4, 5].map((star) => (
  <span key={star} className="star">
    {value >= star ? (
      '★'
      ) : value >= star - 0.5 ? (
      <span className="half-star">★</span>
        ) : (
      <span style={{ color: '#777' }}>☆</span>
      )}
    </span>
    ))}

    <span className="review-text">{text && text}</span>    </div>
  )
}

export default Rating