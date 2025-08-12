import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Home from "./pages/Home";
import Single from "./pages/Single";
import Register from "./pages/Register";
import Writer from "./pages/Writer";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./style.scss";

// Layout commun pour les pages avec Navbar + Footer
function Layout() {
  return (
    <>
      <Navbar />
      <Outlet /> {/* Ici s'affiche la page enfant */}
      <Footer />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/poste/:id", element: <Single /> },
      { path: "write", element: <Writer/> } // route par défaut
    ]
  },
  { path: "/register", element: <Register /> },
  { path: "/login", element: <Login /> }
]);

function App() {
  return (
    <div className="app">
      <div className="container">
        <RouterProvider router={router} />
      </div>
    </div>
  );
}

export default App;