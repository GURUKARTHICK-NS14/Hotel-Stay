import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";

export default function HotelDetails() {
  const { id } = useParams();
  const hotel = useSelector((s) => s.hotels.find((h) => String(h.id) === id));

  if (!hotel) return <p className="empty">Hotel not found. <Link to="/">Back to hotels</Link></p>;

  // Embedded map built from the stored coordinates; no map library needed.
  const mapSrc = `https://www.google.com/maps?q=${hotel.latitude},${hotel.longitude}&z=14&output=embed`;

  return (
    <>
      <Helmet>
        <title>{hotel.title} | StayList</title>
        <meta name="description" content={hotel.description.slice(0, 150)} />
      </Helmet>
      <Link to="/" className="back">Back to hotels</Link>
      <article className="detail">
        <img className="detail-img" src={hotel.image} alt={`Photo of ${hotel.title}`} />
        <div className="detail-info">
          <h1>{hotel.title}</h1>
          <p className="price big">₹{Number(hotel.price).toLocaleString("en-IN")}<small>/night</small></p>
          <p>{hotel.description}</p>
          <dl className="coords">
            <div><dt>Latitude</dt><dd>{hotel.latitude}</dd></div>
            <div><dt>Longitude</dt><dd>{hotel.longitude}</dd></div>
          </dl>
        </div>
      </article>
      <h2>Location</h2>
      <iframe className="map" title={`Map showing the location of ${hotel.title}`} src={mapSrc} loading="lazy" />
    </>
  );
}
