// src/App.jsx
import { useEffect, useState } from "react";
import { db } from "./lib/firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy
} from "firebase/firestore";


function App() {
  const [comentarios, setComentarios] = useState([]);
  const [autor, setAutor] = useState("");
  const [mensaje, setMensaje] = useState("");

  // 🔹 1. Leer comentarios en tiempo real
  useEffect(() => {
    const q = query(collection(db, "comentarios"), orderBy("fecha", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setComentarios(lista);
    });

    return () => unsubscribe(); // limpia el listener al salir
  }, []);

  // 🔹 2. Enviar nuevo comentario
  const enviarComentario = async (e) => {
    e.preventDefault();
    if (!autor.trim() || !mensaje.trim()) return;

    await addDoc(collection(db, "comentarios"), {
      autor,
      mensaje,
      fecha: new Date(),
    });

    setAutor("");
    setMensaje("");
  };

  return (
    <div style={{ margin: "2rem auto", maxWidth: "500px" }}>
      <h1>💬 Comentarios</h1>

      <form onSubmit={enviarComentario}>
       
        <textarea
          placeholder="Escribe tu comentario..."
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: "10px" }}
        />
        <button type="submit">Enviar</button>
      </form>

      <h2 style={{ marginTop: "2rem" }}>🗨️ Comentarios recientes</h2>
      <ul>
        {comentarios.map((c) => (
          <li key={c.id}>
            <strong>{c.autor}:</strong> {c.mensaje}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
