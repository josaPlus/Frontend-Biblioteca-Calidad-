import { useEffect, useState } from "react";
import {
  getLibros,
  createLibro,
  updateLibro,
  deleteLibro,
} from "../api/api";

export default function Libros() {
  const [libros, setLibros] = useState([]);
  const [form, setForm] = useState({
    titulo: "",
    autor: "",
    año_publicacion: "",
  });
  const [editId, setEditId] = useState(null);

  const cargar = async () => {
    const data = await getLibros();
    setLibros(data);
  };

  useEffect(() => {
    cargar();
  }, []);

  const guardar = async () => {
    if (editId) {
      await updateLibro(editId, form);
      setEditId(null);
    } else {
      await createLibro(form);
    }

    setForm({ titulo: "", autor: "", año_publicacion: "" });
    cargar();
  };

  const editar = (libro) => {
    setForm(libro);
    setEditId(libro.id_libro);
  };

  const eliminar = async (id) => {
    await deleteLibro(id);
    cargar();
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Libros</h2>

        <input
          placeholder="Título"
          value={form.titulo}
          onChange={(e) => setForm({ ...form, titulo: e.target.value })}
        />
        <input
          placeholder="Autor"
          value={form.autor}
          onChange={(e) => setForm({ ...form, autor: e.target.value })}
        />
        <input
          placeholder="Año"
          value={form.año_publicacion}
          onChange={(e) =>
            setForm({ ...form, año_publicacion: e.target.value })
          }
        />

        <button className="btn-primary" onClick={guardar}>
          {editId ? "Actualizar" : "Crear"}
        </button>
      </div>

      <div className="card">
        {libros.map((l) => (
          <div key={l.id_libro} className="list-item">
            {l.titulo} - {l.autor}
            <div>
              <button className="btn-warning" onClick={() => editar(l)}>
                Editar
              </button>
              <button
                className="btn-danger"
                onClick={() => eliminar(l.id_libro)}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
