import { useEffect, useState } from "react";
import {
    getPrestamos,
    createPrestamo,
    deletePrestamo,
    getUsuarios,
    getLibros,
} from "../api/api";

export default function Prestamos() {
    const [prestamos, setPrestamos] = useState([]);
    const [usuarios, setUsuarios] = useState([]);
    const [libros, setLibros] = useState([]);

    const [form, setForm] = useState({
        id_usuario: "",
        id_libro: "",
        fecha_prestamo: "",
        fecha_devolucion: "",
        estado: "pendiente",
    });

    const cargar = async () => {
        setPrestamos(await getPrestamos());
        setUsuarios(await getUsuarios());
        setLibros(await getLibros());
    };

    useEffect(() => {
        cargar();
    }, []);

    const guardar = async () => {
        await createPrestamo(form);

        setForm({
            id_usuario: "",
            id_libro: "",
            fecha_prestamo: "",
            fecha_devolucion: "",
            estado: "pendiente",
        });

        cargar();
    };

    const eliminar = async (id) => {
        await deletePrestamo(id);
        cargar();
    };

    const nombreUsuario = (id) =>
        usuarios.find((u) => u.id_usuario === id)?.nombre || id;

    const tituloLibro = (id) =>
        libros.find((l) => l.id_libro === id)?.titulo || id;

    return (
        <div className="container">
            <div className="card">
                <h2>Registrar préstamo</h2>

                <div className="form-group">
                    <label>Usuario que solicita el libro</label>
                    <select
                        value={form.id_usuario}
                        onChange={(e) =>
                            setForm({ ...form, id_usuario: Number(e.target.value) })
                        }
                    >
                        <option value="">Seleccione un usuario</option>
                        {usuarios.map((u) => (
                            <option key={u.id_usuario} value={u.id_usuario}>
                                {u.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Libro a prestar</label>
                    <select
                        value={form.id_libro}
                        onChange={(e) =>
                            setForm({ ...form, id_libro: Number(e.target.value) })
                        }
                    >
                        <option value="">Seleccione un libro</option>
                        {libros.map((l) => (
                            <option key={l.id_libro} value={l.id_libro}>
                                {l.titulo}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Fecha de préstamo</label>
                    <input
                        type="date"
                        value={form.fecha_prestamo}
                        onChange={(e) =>
                            setForm({ ...form, fecha_prestamo: e.target.value })
                        }
                    />
                </div>

                <div className="form-group">
                    <label>Fecha estimada de devolución</label>
                    <input
                        type="date"
                        value={form.fecha_devolucion}
                        onChange={(e) =>
                            setForm({ ...form, fecha_devolucion: e.target.value })
                        }
                    />
                </div>

                <button className="btn-primary" onClick={guardar}>
                    Registrar préstamo
                </button>
            </div>

        </div>
    );
}
