import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store/index";
import {
  Box,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Container,
  Typography,
  IconButton,
  Tooltip, // Importamos el componente Tooltip
} from "@mui/material";
import { Add as AddIcon, DeleteForever as DeleteForeverIcon } from "@mui/icons-material";

interface ItemType {
  id?: number;
  nombre: string;
  marca: string;
  tipo: string;
  precio: number;
}

const itemInitialState: ItemType = {
  nombre: "",
  marca: "",
  tipo: "",
  precio: 0,
};

const Dashboard = () => {
  const [item, setItem] = useState<ItemType>(itemInitialState);
  const [tableData, setTableData] = useState<ItemType[]>([]);
  
  // Obtener el rol del usuario desde Redux
  const userRol = useSelector((state: RootState) => state.auth.userRol);

  //Función para obtener los registros que mostraremos en la tabla
  const fetchItems = async () => {
    try {
      const response = await fetch("http://localhost:3030/getItems");
      const data = await response.json();
      setTableData(data.data || []);
    } catch (error) {
      console.error("Error al obtener items:", error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    //Función para insertar un nuevo registro
    try {
      const response = await fetch("http://localhost:3030/addItem", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre: item.nombre,
          marca: item.marca,
          tipo: item.tipo,
          precio: item.precio,
        }),
      });

      const result = await response.json();

      if (result.success) {
        alert("Datos guardados con éxito");
        setItem(itemInitialState);
        fetchItems();
      } else {
        alert(result.message || "Error al guardar los datos");
      }
    } catch (error) {
      console.error("Error al insertar:", error);
      alert("Error al guardar los datos");
    }
  };

  //Función para eliminar un registro
  const handleDeleteItem = async (row: ItemType) => {
    try {
      const response = await fetch(`http://localhost:3030/deleteItem?id=${row.id}`);
      const result = await response.json();

      if (result.success) {
        alert("Registro eliminado con éxito");
        fetchItems();
      } else {
        alert(result.message || "Error al eliminar");
      }
    } catch (error) {
      console.error("Error al eliminar:", error);
      alert("Error al eliminar el registro");
    }
  };

  //Formulario de inserción de datos y la tabla para mostrar los datos insertados
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h5" gutterBottom>
          Agregar Datos
        </Typography>
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}
        >
          <TextField
            label="Nombre"
            value={item.nombre}
            onChange={(e) => setItem({ ...item, nombre: e.target.value })}
            required
            sx={{ flex: 1, minWidth: 200 }}
          />
          <TextField
            label="Marca"
            value={item.marca}
            onChange={(e) => setItem({ ...item, marca: e.target.value })}
            required
            sx={{ flex: 1, minWidth: 200 }}
          />
          <TextField
            label="Tipo"
            value={item.tipo}
            onChange={(e) => setItem({ ...item, tipo: e.target.value })}
            required
            sx={{ flex: 1, minWidth: 200 }}
          />
          <TextField
            label="Precio"
            type="number"
            value={item.precio}
            onChange={(e) => setItem({ ...item, precio: Number(e.target.value) })}
            required
            sx={{ flex: 1, minWidth: 200 }}
          />
          
          <Tooltip title="Guardar este nuevo registro en la tabla" arrow placement="top">
            <Button
              type="submit"
              variant="outlined"
              startIcon={<AddIcon />}
              sx={{ minWidth: 150 }}
            >
              Insertar Datos
            </Button>
          </Tooltip>
        </Box>
      </Paper>

      <TableContainer component={Paper}>
        <Table aria-label="Tabla de colección">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#1976d2" }}>
              {/* Solo mostrar columna de Acciones si el usuario es admin */}
              {userRol === "admin" && (
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Acciones</TableCell>
              )}
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Nombre</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Marca</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Tipo</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Precio</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {tableData.map((row: ItemType) => (
              <TableRow key={row.id}>
                {/* Solo mostrar botón de eliminar si el usuario es admin */}
                {userRol === "admin" && (
                  <TableCell>
                    <Tooltip title={`Eliminar ${row.nombre} de la tabla`} arrow placement="right">
                      <IconButton onClick={() => handleDeleteItem(row)} color="error">
                        <DeleteForeverIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                )}
                <TableCell>{row.nombre}</TableCell>
                <TableCell>{row.marca}</TableCell>
                <TableCell>{row.tipo}</TableCell>
                <TableCell>{row.precio}€</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default Dashboard;