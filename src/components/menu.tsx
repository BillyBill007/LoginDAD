import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/index";
import { logout } from "../store/authSlice";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Avatar,
  Tooltip,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Home as HomeIcon,
  Assessment as AssessmentIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
  AdminPanelSettings as AdminIcon,
  Help as HelpIcon, // Importamos el icono para el botón de ayuda
} from "@mui/icons-material";

const Menu = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userData = useSelector((state: RootState) => state.auth) || {};
  const isLoggedin = userData?.isAutenticated || false;
  const userRol = userData?.userRol || "";

  useEffect(() => {
    if (!isLoggedin) {
      navigate("/");
    }
  }, [isLoggedin, navigate]);

  const toggleDrawer = (open: boolean) => () => {
    setDrawerOpen(open);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  //Menu desplegable con redireccionamiento a las distintas paginas y cierre de sesion
  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <List>
        <Link to="/home" style={{ textDecoration: "none", color: "black" }}>
          <ListItem disablePadding>
            <Tooltip title="Ir a la página de inicio" arrow placement="right">
              <ListItemButton>
                <ListItemIcon>
                  <HomeIcon />
                </ListItemIcon>
                <ListItemText primary="Inicio" />
              </ListItemButton>
            </Tooltip>
          </ListItem>
        </Link>

        {/* Solo mostrar Informes si el usuario es admin */}
        {userRol === "admin" && (
          <Link to="/reports" style={{ textDecoration: "none", color: "black" }}>
            <ListItem disablePadding>
              <Tooltip title="Ver los informes del sistema" arrow placement="right">
                <ListItemButton>
                  <ListItemIcon>
                    <AssessmentIcon />
                  </ListItemIcon>
                  <ListItemText primary="Informes" />
                </ListItemButton>
              </Tooltip>
            </ListItem>
          </Link>
        )}

        {/* Botón de Ayuda para abrir el PDF */}
          <ListItem disablePadding>
            <Tooltip title="Abrir el manual de usuario en una nueva pestaña" arrow placement="right">
              <ListItemButton component="a" href="/Caso_Rial_Lucas_UT4A1.pdf" target="_blank" rel="noopener noreferrer">
                <ListItemIcon>
                  <HelpIcon />
                </ListItemIcon>
                <ListItemText primary="Ayuda" />
              </ListItemButton>
            </Tooltip>
          </ListItem>

        <ListItem disablePadding>
           {/* Tooltip añadido al botón de Salir */}
          <Tooltip title="Cerrar sesión actual" arrow placement="right">
            <ListItemButton onClick={handleLogout}>
              <ListItemIcon>
                <LogoutIcon sx={{ color: "red" }} />
              </ListItemIcon>
              <ListItemText
                primary="Salir"
                primaryTypographyProps={{ sx: { color: "red", fontWeight: "bold" } }}
              />
            </ListItemButton>
          </Tooltip>
        </ListItem>
      </List>
    </Box>
  );

  //Barra de navegación superior con el menú desplegable, el nombre del usuario y el icono de avatar
  return (
    <>
      <AppBar position="static">
        <Toolbar>
        <Tooltip title="Abrir Menu" arrow placement="bottom" >
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            onClick={toggleDrawer(true)}
          >
            <MenuIcon />
          </IconButton>
          </Tooltip>

          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, textAlign: "center" }}
          >
            {userData?.userName || "Usuario"}
          </Typography>

          <Tooltip title={`Rol: ${userRol === "admin" ? "Administrador" : "Usuario"}`} arrow placement="bottom">
            <Avatar sx={{ bgcolor: userRol === "admin" ? "error.main" : "secondary.main" }}>
              {userRol === "admin" ? <AdminIcon /> : <PersonIcon />}
            </Avatar>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </>
  );
};

export default Menu;