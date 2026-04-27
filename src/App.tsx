import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store/index";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Reports from "./pages/Reports";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;