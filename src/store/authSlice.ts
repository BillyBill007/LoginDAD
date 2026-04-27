import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

// Creamos el tipo AuthState. Este tipo será un objeto cuyos elementos son un boolean y dos strings.
export interface AuthState { 
  isAutenticated: boolean, 
  userName: string, 
  userRol: string 
} 

// Función para cargar el estado desde localStorage
const loadStateFromLocalStorage = (): AuthState => {
  try {
    const serializedState = localStorage.getItem('authState');
    if (serializedState === null) {
      // Si no hay nada guardado, devolvemos el estado inicial
      return {
        isAutenticated: false,
        userName: '',
        userRol: ''
      };
    }
    // Si hay algo guardado, lo parseamos y devolvemos
    return JSON.parse(serializedState);
  } catch (err) {
    // Si hay algún error, devolvemos el estado inicial
    return {
      isAutenticated: false,
      userName: '',
      userRol: ''
    };
  }
};

// Declaramos la variable initialAuthState cargando el estado desde localStorage
// Si el usuario ya había iniciado sesión, se cargará automáticamente
const initialAuthState: AuthState = loadStateFromLocalStorage();

// Creamos los reducers dentro de la función createSlice y los asignamos a la variable authSlice:
// . Primero le damos un nombre
// . Segundo establecemos el estado inicial
// . Tercero creamos los reducers: login y logout
const authSlice = createSlice({ 
  name: 'authentication', 
  initialState: initialAuthState, 
  reducers: { 

    // El reducer login: el usuario está autenticado. 
    // Ya tenemos el nombre y rol de usuario en action.payload
    login: (state, action: PayloadAction<{ name: string; rol: string }>) => { 
      const userData = action.payload // Obtenemos el nombre y rol de usuario y lo asignamos a la variable userData 
      state.isAutenticated = true // Establecemos a true isAutenticated en la store 
      state.userName = userData.name // Es lo mismo que: action.payload.name --> Establecemos el nombre de usuario en la store 
      state.userRol = userData.rol // Es lo mismo que: action.payload.rol --> Establecemos el rol de usuario en la store 
      
      // Guardamos el estado en localStorage para que persista
      localStorage.setItem('authState', JSON.stringify(state));
    }, 

    // El reducer logout es cuando el usuario no está autenticado. 
    // No hay que hacer ninguna action puesto que no recibimos ningún dato del usuario.
    logout: () => { 
      // Limpiamos el localStorage al hacer logout
      localStorage.removeItem('authState');
      
      // Cuando el usuario no está autenticado volvemos al estado inicial.
      // (IMPORTANTE: en Redux Toolkit hay que devolver el estado, no reasignarlo)
      return {
        isAutenticated: false,
        userName: '',
        userRol: ''
      };
    } 
  } 
}) 

// Exportamos las acciones del reducer directamente (login y logout)
export const { login, logout } = authSlice.actions

// Exportamos el reducer en sí 
export default authSlice.reducer