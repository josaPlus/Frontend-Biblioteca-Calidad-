import { Link } from "react-router-dom";
import "../App.css";

export default function Menu() {
  return (
    <nav className="menu">
      <h2>Biblioteca</h2>

      <div className="menu-links">
        <Link to="/">Libros</Link>
        <Link to="/usuarios">Usuarios</Link>
        <Link to="/prestamos">Préstamos</Link>
      </div>
    </nav>
  );
}
