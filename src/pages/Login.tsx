import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../store/authSlice";
// Importamos Tooltip de Material UI para la ayuda contextual
import { Tooltip } from "@mui/material";

interface LoginResponse {
  success: boolean;
  user?: { nombre: string; rol: string };
  message?: string;
}

const Login = () => {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:3030/login?user=${encodeURIComponent(user)}&password=${encodeURIComponent(password)}`
      );
      const data: LoginResponse = await res.json();

      if (!data.success || !data.user) {
        setError(data.message || "Credenciales incorrectas");
      } else {
        dispatch(login({ name: data.user.nombre, rol: data.user.rol }));
        navigate("/home");
      }
    } catch {
      setError("Error al conectar con el servidor");
    }

    setLoading(false);
  };

  return (
    <div style={{ display:"flex", justifyContent:"center", alignItems:"center", height:"100vh" }}>
      <form
        onSubmit={handleSubmit}
        style={{
          width:360,
          padding:40,
          background:"#fff",
          borderRadius:12,
          boxShadow:"0 0 15px rgba(0,0,0,0.15)",
          display:"flex",
          flexDirection:"column",
          gap:20
        }}
      >
        <h2 style={{ textAlign:"center", fontSize: "28px" }}>Iniciar Sesión</h2>

        <Tooltip title="Introduce tu nombre de usuario" arrow placement="right">
          <input
            type="text"
            placeholder="Usuario"
            value={user}
            onChange={e => setUser(e.target.value)}
            required
            style={{ padding: "12px", fontSize: "18px", borderRadius: 8, border: "1px solid #ccc" }}
          />
        </Tooltip>

        <Tooltip title="Introduce tu contraseña" arrow placement="right">
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{ padding: "12px", fontSize: "18px", borderRadius: 8, border: "1px solid #ccc" }}
          />
        </Tooltip>

        {error && <p style={{ color:"red", textAlign:"center", fontSize: "16px" }}>{error}</p>}

        <Tooltip title="Haz clic para acceder a la aplicación" arrow placement="bottom">
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "12px",
              fontSize: "18px",
              borderRadius: 8,
              border: "2px solid #1976d2",
              background: "transparent",
              color: "#1976d2",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {loading ? "Cargando..." : "Entrar"}
          </button>
        </Tooltip>
      </form>
    </div>
  );
};

export default Login;