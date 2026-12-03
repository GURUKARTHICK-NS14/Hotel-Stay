import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">Stay<span>List</span></Link>
        <nav>
          <NavLink to="/" end>Hotels</NavLink>
          <Link to="/hotels/new" className="btn btn-primary">+ Add hotel</Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
