import { useRouteError } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";

export default function ErrorPage() {
  const error: any = useRouteError();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        textAlign: "center",
      }}
    >
      <Typography variant="h3" color="error" gutterBottom>
        ¡Ups! Algo salió mal.
      </Typography>
      <Typography variant="h5">
        {error.statusText || error.message || "Página no encontrada."}
      </Typography>
      <Button href="/" variant="contained" sx={{ mt: 3 }}>
        Volver al inicio
      </Button>
    </Box>
  );
}
