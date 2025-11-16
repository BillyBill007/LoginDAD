import "./App.css";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Reports from "./pages/Reports";
import ErrorPage from "./pages/ErrorPage";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/", 
    element: <Login />,
    errorElement: <ErrorPage />, // 👈 Página de error personalizada
  },
  {
    path: "/home",
    element: <Home />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/reports",
    element: <Reports />,
    errorElement: <ErrorPage />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
