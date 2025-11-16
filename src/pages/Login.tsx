import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  CssBaseline,
  Paper,
  TextField,
  Typography,
  Alert,
  IconButton,
  InputAdornment,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authActions } from "../store/authSlice";

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [tipo, setTipo] = useState<"success" | "error" | undefined>(undefined);

  // Base de datos simulada
  const bduser = "Pacheco";
  const bdpasswd = "1234";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Usuario:", usuario, "Contraseña:", contrasena);

    if (usuario === bduser && contrasena === bdpasswd) {
      dispatch(
        authActions.login({
          name: usuario,
          rol: "administrador",
        })
      );

      navigate("/home");
    } else {
      setMensaje("Usuario o contraseña incorrectos.");
      setTipo("error");
    }
  };

  return (
    <Container
      component="main"
      maxWidth={false}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        bgcolor: "common.white", // Fondo blanco
        color: "text.primary",   // Texto negro por defecto
      }}
    >
      <CssBaseline />
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: "100%",
          bgcolor: "common.white", // Fondo blanco del Paper
          color: "text.primary",   // Texto negro dentro del Paper
        }}
      >
        <Typography variant="h5" align="center" gutterBottom>
          Iniciar sesión
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            margin="normal"
            required
            fullWidth
            label="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />

          <TextField
            margin="normal"
            required
            fullWidth
            label="Contraseña"
            type={showPassword ? "text" : "password"}
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword((prev) => !prev)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button type="submit" fullWidth variant="contained" sx={{ mt: 3 }}>
            Acceder
          </Button>
        </Box>

        {mensaje && (
          <Alert severity={tipo} sx={{ mt: 2 }}>
            {mensaje}
          </Alert>
        )}
      </Paper>
    </Container>
  );
}
