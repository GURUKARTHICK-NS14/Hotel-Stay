import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Helmet } from "react-helmet";
import HotelCard from "../components/HotelCard";
import Pagination from "../components/Pagination";
import { deleteHotel } from "../redux/actions";

const PER_PAGE = 4;

function HotelList() {
  const hotels = useSelector((state) => state.hotels);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);
  const [popup, setPopup] = useState("");

  // hide the success popup after 3 seconds
  useEffect(() => {
    if (!popup) return;
    const timer = setTimeout(() => setPopup(""), 3000);
    return () => clearTimeout(timer);
  }, [popup]);

  // search and price filter work together
  const filtered = hotels.filter((hotel) => {
    const titleMatch = hotel.title.toLowerCase().includes(search.trim().toLowerCase());
    const minMatch = minPrice === "" || hotel.price >= Number(minPrice);
    const maxMatch = maxPrice === "" || hotel.price <= Number(maxPrice);
    return titleMatch && minMatch && maxMatch;
  });

  // keep the page number valid (for example after deleting the last card on a page)
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PER_PAGE;
  const visibleHotels = filtered.slice(start, start + PER_PAGE);

  // whenever a filter changes, go back to page 1
  const handleFilter = (setter) => (e) => {
    setter(e.target.value);
    setPage(1);
  };

  const handleDelete = (hotel) => {
    if (window.confirm(`Delete "${hotel.title}"?`)) {
      dispatch(deleteHotel(hotel.id));
      setPopup(`"${hotel.title}" deleted successfully`);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    setPage(1);
  };

  return (
    <>
      <Helmet>
        <title>Hotels | StayList</title>
        <meta name="description" content="Browse, search and manage hotel listings by title and price." />
      </Helmet>

      {popup && <div className="popup" role="status">{popup}</div>}

      <section className="banner">
        <div className="container">
          <h1>Hotels in Tamil Nadu</h1>
          <p>Home &gt; Hotels</p>
        </div>
      </section>

      <div className="container layout">
        <aside className="sidebar">
          <div className="panel">
            <h2>Search</h2>
            <input
              type="search"
              placeholder="Hotel title"
              aria-label="Search by title"
              value={search}
              onChange={handleFilter(setSearch)}
            />
          </div>

          <div className="panel">
            <h2>Price range</h2>
            <div className="price-inputs">
              <div>
                <label htmlFor="min">Min</label>
                <input id="min" type="number" min="0" placeholder="₹0" value={minPrice} onChange={handleFilter(setMinPrice)} />
              </div>
              <div>
                <label htmlFor="max">Max</label>
                <input id="max" type="number" min="0" placeholder="₹10000" value={maxPrice} onChange={handleFilter(setMaxPrice)} />
              </div>
            </div>
            <button className="btn btn-block" onClick={clearFilters}>Clear filters</button>
          </div>
        </aside>

        <section className="results">
          <div className="results-bar">
            <strong>{filtered.length} hotel{filtered.length !== 1 && "s"} found</strong>
          </div>

          {visibleHotels.length === 0 ? (
            <p className="empty">No hotels found. Try changing the title or price range.</p>
          ) : (
            visibleHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} onDelete={handleDelete} />
            ))
          )}

          <Pagination page={currentPage} totalItems={filtered.length} perPage={PER_PAGE} onChange={setPage} />
        </section>
      </div>
    </>
  );
}

export default HotelList;
