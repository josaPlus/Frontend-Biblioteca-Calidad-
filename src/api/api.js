const API_URL = "http://127.0.0.1:8000";

// CRUD LIBROS
export const getLibros = async () => {
  const res = await fetch(`${API_URL}/libros`);
  return res.json();
};

export const getLibroById = async (id) => {
  const res = await fetch(`${API_URL}/libros/${id}`);
  return res.json();
}

export const createLibro = async (libro) => {
  const res = await fetch(`${API_URL}/libros`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(libro),
  });
  return res.json();
};

export const updateLibro = async (id, libro) => {
  const res = await fetch(`${API_URL}/libros/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(libro),
  });
  return res.json();
};

export const deleteLibro = async (id) => {
    await fetch(`${API_URL}/libros/${id}`, { method: "DELETE" });   
};

// CRUD USUARIOS
export const getUsuarios = async () => {
  const res = await fetch(`${API_URL}/usuarios`);
  return res.json();
}; 

export const getUsuarioById = async (id) => {
  const res = await fetch(`${API_URL}/usuarios/${id}`);
  return res.json();
};   

export const createUsuario = async (usuario) => {
    const res = await fetch(`${API_URL}/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario),
    });
    return res.json();
};

export const updateUsuario = async (id, usuario) => {
    const res = await fetch(`${API_URL}/usuarios/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario),
    });
    return res.json();
};

export const deleteUsuario = async (id) => {
    await fetch(`${API_URL}/usuarios/${id}`, { method: "DELETE" });
};

// CRUD PRESTAMOS
export const getPrestamos = async () => {
    const res = await fetch(`${API_URL}/prestamos`);
    return res.json();
};

export const getPrestamoById = async (id) => {
    const res = await fetch(`${API_URL}/prestamos/${id}`);
    return res.json();
};

export const createPrestamo = async (prestamo) => {
    const res = await fetch(`${API_URL}/prestamos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(prestamo),
    });
    return res.json();
};

export const updatePrestamo = async (id, prestamo) => {
    const res = await fetch(`${API_URL}/prestamos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(prestamo),
    });
    return res.json();
};

export const deletePrestamo = async (id) => {
    await fetch(`${API_URL}/prestamos/${id}`, { method: "DELETE" });
};

