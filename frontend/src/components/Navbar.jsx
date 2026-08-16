import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

      <div className="container">

        <span className="navbar-brand">
          Perpus UNSIA
        </span>

        <div>

          <Link
            className="btn btn-light me-2"
            to="/dashboard"
          >
            Dashboard
          </Link>

          <Link
            className="btn btn-light me-2"
            to="/books"
          >
            Buku
          </Link>

          <Link
            className="btn btn-light me-2"
            to="/loans"
          >
            Peminjaman
          </Link>

          <button
            className="btn btn-danger"
            onClick={logout}
          >
            Logout
          </button>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;