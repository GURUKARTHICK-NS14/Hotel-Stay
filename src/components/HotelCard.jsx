import { Link } from "react-router-dom";

function HotelCard({ hotel, onDelete }) {
  return (
    <article className="card">
      <Link to={`/hotels/${hotel.id}`} className="card-img">
        <img src={hotel.image} alt={`${hotel.title} hotel`} />
      </Link>

      <div className="card-info">
        <h3>
          <Link to={`/hotels/${hotel.id}`}>{hotel.title}</Link>
        </h3>
        <p className="snippet">{hotel.description}</p>
      </div>

      <div className="card-side">
        <p className="price">
          ₹{Number(hotel.price).toLocaleString("en-IN")}
          <span>per night</span>
        </p>
        <Link to={`/hotels/${hotel.id}`} className="btn btn-primary">View details</Link>
        <div className="card-actions">
          <Link to={`/hotels/${hotel.id}/edit`} className="btn btn-small">Edit</Link>
          <button className="btn btn-small btn-danger" onClick={() => onDelete(hotel)}>Delete</button>
        </div>
      </div>
    </article>
  );
}

export default HotelCard;
