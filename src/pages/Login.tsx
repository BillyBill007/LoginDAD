import React from "react";
import { Container, Typography, Button, Stack, Box } from "@mui/material";

const Login: React.FC = () => {
  return (
    <Container
      maxWidth={false}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center", // centra horizontalmente
        justifyContent: "center", // centra verticalmente si hay espacio
        minHeight: "100vh", // ocupa toda la altura de la pantalla
        textAlign: "center", // centra el texto dentro del Container
        gap: 2, // espacio vertical entre elementos
      bgcolor: "background.default",
      }}
    >
      {/* Títulos con diferentes variantes y colores */}
      <Typography variant="h1" color="primary" gutterBottom>
        Página de Login de Lucas Caso Rial
      </Typography>

      <Typography variant="h2" color="secondary" gutterBottom>
        Bienvenido a la aplicación
      </Typography>

      <Typography variant="h3" color="error" gutterBottom>
        Inicia sesión para continuar
      </Typography>

      <Typography variant="subtitle1" color="success.main" gutterBottom>
        Subtítulo de ejemplo con color de éxito
      </Typography>

      <Typography variant="body1" color="text.primary" gutterBottom>
        Este es un texto de ejemplo para mostrar el estilo de body1.
      </Typography>

      <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
        Texto pequeño tipo caption
      </Typography>

      {/* Botones centrados */}
      <Stack
        direction="row"
        spacing={2}
        justifyContent="center"
        flexWrap="wrap" // permite que los botones pasen a la siguiente línea si no caben
        sx={{ mt: 4 }}
      >
        <Button variant="text" color="primary">
          Botón Primario
        </Button>

        <Button variant="contained" color="secondary">
          Botón Secundario
        </Button>

        <Button variant="outlined" color="error">
          Botón Error
        </Button>

        <Button variant="contained" color="success">
          Botón Éxito
        </Button>

        <Button variant="outlined" color="warning">
          Botón Alerta
        </Button>
      </Stack>
    </Container>
  );
};

export default Login;
