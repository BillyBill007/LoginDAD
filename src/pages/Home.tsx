import React from "react";
import { Container, Typography, Button, Stack } from "@mui/material";
// Importamos useSelector y useDispatch de Redux
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/index";
import { authActions } from "../store/authSlice";
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Obtenemos los datos del usuario desde el store
  const userData = useSelector((state: RootState) => state.authenticator);

  // Función para cerrar sesión
  const handleLogout = () => {
    console.log("Cerrando sesión");
    dispatch(authActions.logout()); // Cambiamos el estado a logout en el store
    navigate("/"); // Redirigimos a la página principal
  };

  console.log("Datos del store:", userData); // Comprobamos en consola

  return (
    <Container
      maxWidth={false}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        textAlign: "center",
        gap: 2,
        bgcolor: "common.white", // Fondo blanco
        color: "text.primary",   // Texto negro por defecto
      }}
    >
      {/* Títulos con diferentes variantes y colores */}
      <Typography variant="h1" gutterBottom>
        Página de Login de Lucas Caso Rial
      </Typography>

      <Typography variant="h2" gutterBottom>
        Bienvenido a la aplicación
      </Typography>

      <Typography variant="h3" color="error" gutterBottom>
        Inicia sesión para continuar
      </Typography>

      {/* Mostramos los datos del store */}
      <Typography variant="h4" gutterBottom>
        Usuario: {userData.userName}
      </Typography>

      <Typography variant="h5" gutterBottom>
        Rol: {userData.userRol}
      </Typography>

      <Typography variant="subtitle1" gutterBottom>
        Subtítulo de ejemplo
      </Typography>

      <Typography variant="body1" gutterBottom>
        Este es un texto de ejemplo para mostrar el estilo de body1.
      </Typography>

      <Typography variant="caption" display="block" gutterBottom>
        Texto pequeño tipo caption
      </Typography>

      {/* Botones centrados */}
      <Stack
        direction="row"
        spacing={2}
        justifyContent="center"
        flexWrap="wrap"
        sx={{ mt: 4 }}
      >
        <Button variant="text">Botón Primario</Button>
        <Button variant="contained">Botón Secundario</Button>
        <Button variant="outlined" color="error">
          Botón Error
        </Button>
        <Button variant="contained" color="success">
          Botón Éxito
        </Button>
        <Button variant="outlined" color="warning">
          Botón Alerta
        </Button>
        <Button variant="contained" color="error" onClick={handleLogout}>
          SALIR
        </Button>
      </Stack>
    </Container>
  );
};

export default Home;
