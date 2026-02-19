import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menu from "./components/Menu";

import Libros from "./pages/Libros";
import Usuarios from "./pages/Usuarios";
import Prestamos from "./pages/Prestamos";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Menu />

        <div className="content">
          <Routes>
            <Route path="/" element={<Libros />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route path="/prestamos" element={<Prestamos />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}


export default App;
