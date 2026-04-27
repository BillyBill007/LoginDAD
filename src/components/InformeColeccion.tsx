import MaterialTable, { type Column } from "@material-table/core";
import { ExportCsv, ExportPdf } from "@material-table/exporters";
import { Box } from "@mui/material";

interface ItemType {
  id?: number;
  nombre: string;
  marca: string;
  tipo: string;
  precio: number;
}

interface InformeColeccionProps {
  datos: ItemType[];
}

const InformeColeccion = ({ datos }: InformeColeccionProps) => {
  // Definir las columnas de la tabla
  const columns: Column<ItemType>[] = [
    {
      title: "Nombre",
      field: "nombre",
      filtering: false,
    },
    {
      title: "Marca",
      field: "marca",
      filtering: true,
    },
    {
      title: "Tipo",
      field: "tipo",
      filtering: true,
    },
    {
      title: "Precio",
      field: "precio",
      filtering: false,
      type: "currency",
      currencySetting: {
        currencyCode: "EUR",
        locale: "es-ES",
      },
    },
  ];

  // Calcular la suma total de precios
  const totalPrecios = datos.reduce((sum, item) => sum + item.precio, 0);

  return (
    <Box sx={{ mt: 4 }}>
      <MaterialTable
        title="Informe de Colección"
        columns={columns}
        data={datos}
        options={{
          // Exportación a PDF y CSV
          exportMenu: [
            {
              label: "Exportar PDF",
              exportFunc: (cols, datas) => ExportPdf(cols, datas, "Informe_Coleccion"),
            },
            {
              label: "Exportar CSV",
              exportFunc: (cols, datas) => ExportCsv(cols, datas, "Informe_Coleccion"),
            },
          ],
          // Permitir que el usuario elija qué columnas mostrar
          columnsButton: true,
          // Permitir mover las columnas
          draggable: true,
          // Activar filtrado por columnas
          filtering: true,
          // Paginación
          pageSize: 10,
          pageSizeOptions: [5, 10, 20, 50],
          // Estilo personalizado
          headerStyle: {
            backgroundColor: "#1976d2",
            color: "#FFF",
            fontWeight: "bold",
          },
          rowStyle: {
            backgroundColor: "#f5f5f5",
          },
          // Mostrar búsqueda
          search: true,
          // Exportar todos los datos (no solo la página actual)
          exportAllData: true,
        }}
        localization={{
          header: {
            actions: "Acciones",
          },
          body: {
            emptyDataSourceMessage: "No hay registros para mostrar",
            filterRow: {
              filterTooltip: "Filtrar",
            },
          },
          toolbar: {
            searchTooltip: "Buscar",
            searchPlaceholder: "Buscar",
            exportTitle: "Exportar",
            exportAriaLabel: "Exportar",
            exportCSVName: "Exportar como CSV",
            showColumnsTitle: "Mostrar columnas",
            showColumnsAriaLabel: "Mostrar columnas",
          },
          pagination: {
            labelRows: "filas",
            labelDisplayedRows: "{from}-{to} de {count}",
            firstTooltip: "Primera página",
            previousTooltip: "Página anterior",
            nextTooltip: "Página siguiente",
            lastTooltip: "Última página",
          },
        }}
      />
      
      {/* Mostrar el total de precios debajo de la tabla */}
      <Box
        sx={{
          mt: 2,
          p: 2,
          backgroundColor: "#1976d2",
          color: "white",
          fontWeight: "bold",
          textAlign: "right",
          borderRadius: 1,
        }}
      >
        TOTAL COLECCIÓN: {totalPrecios.toFixed(2)} €
      </Box>
    </Box>
  );
};

export default InformeColeccion;