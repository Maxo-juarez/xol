import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import ProtectedRoute from "./components/ProtectedRoute";
import SobreNosotros from "./pages/SobreNosotros";
import NuestraHistoria from "./pages/NuestraHistoria";
import StreetwearCulture from "./pages/StreetwearCulture";
import Contacto from "./pages/Contacto";
function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

      <Route
  path="/admin"
  element={
    <ProtectedRoute
      roles={["admin", "editor"]}
    >
      <AdminDashboard />
    </ProtectedRoute>
  }
/>

        <Route
          path="/privacy"
          element={<Privacy />}
        />

        <Route
          path="/terms"
          element={<Terms />}
        />

        <Route
  path="/sobre-nosotros"
  element={<SobreNosotros />}
/>


<Route
  path="/nuestra-historia"
  element={<NuestraHistoria />}
/>


<Route
  path="/streetwear-culture"
  element={<StreetwearCulture />}
/>

<Route
  path="/contacto"
  element={<Contacto />}
/>


      </Routes>

    </BrowserRouter>

  );

}

export default App;