import { useEffect, useState } from "react";
import {
  getUsuarios,
  createUsuario,
  updateUsuario,
  deleteUsuario,
} from "../api/api";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    contraseña: "",
  });
  const [editId, setEditId] = useState(null);

  const cargar = async () => {
    setUsuarios(await getUsuarios());
  };

  useEffect(() => {
    cargar();
  }, []);

  const guardar = async () => {
    if (editId) {
      await updateUsuario(editId, form);
      setEditId(null);
    } else {
      await createUsuario(form);
    }

    setForm({ nombre: "", email: "", contraseña: "" });
    cargar();
  };

  const editar = (u) => {
    setForm(u);
    setEditId(u.id_usuario);
  };

  const eliminar = async (id) => {
    await deleteUsuario(id);
    cargar();
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Usuarios</h2>

        <input
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Contraseña"
          value={form.contraseña}
          onChange={(e) =>
            setForm({ ...form, contraseña: e.target.value })
          }
        />

        <button className="btn-primary" onClick={guardar}>
          {editId ? "Actualizar" : "Crear"}
        </button>
      </div>

      <div className="card">
        {usuarios.map((u) => (
          <div key={u.id_usuario} className="list-item">
            {u.nombre} - {u.email}
            <div>
              <button className="btn-warning" onClick={() => editar(u)}>
                Editar
              </button>
              <button
                className="btn-danger"
                onClick={() => eliminar(u.id_usuario)}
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
