import { useState } from "react";
import Menu from "../components/menu";
import InformeColeccion from "../components/InformeColeccion";
import { Container, Typography, Button, Box, Tooltip } from "@mui/material";
import { Assessment as AssessmentIcon } from "@mui/icons-material";

interface ItemType {
  id?: number;
  nombre: string;
  marca: string;
  tipo: string;
  precio: number;
}

export default function Reports() {
  const [mostrarInforme, setMostrarInforme] = useState(false);
  const [datosInforme, setDatosInforme] = useState<ItemType[]>([]);

  const handleGenerarInforme = async () => {
    try {
      const response = await fetch("http://localhost:3030/getItems");
      const data = await response.json();

      if (data.success) {
        setDatosInforme(data.data || []);
        setMostrarInforme(true);
      } else {
        alert("Error al obtener los datos para el informe");
      }
    } catch (error) {
      console.error("Error al generar informe:", error);
      alert("Error al generar el informe");
    }
  };

  return (
    <>
      <Menu />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Página de Informes de Lucas
        </Typography>

        <Box sx={{ mt: 3 }}>
          <Tooltip title="Genera un informe con todos los datos de la colección" arrow>
            <Button
              variant="contained"
              color="primary"
              startIcon={<AssessmentIcon />}
              onClick={handleGenerarInforme}
            >
              INFORME COLECCIÓN
            </Button>
          </Tooltip>
        </Box>

        {mostrarInforme && <InformeColeccion datos={datosInforme} />}
      </Container>
    </>
  );
}