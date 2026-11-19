import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./pages/Homepage.jsx";
import Loginpage from "./pages/Loginpage.jsx";
import Signuppage from "./pages/Signuppage.jsx";
import Menupage from "./pages/Menupage.jsx";
import Dealspage from "./pages/Dealspage.jsx";
import Contactpage from "./pages/Contactpage.jsx";
import Cartpage from "./pages/Cartpage.jsx";
import { Provider } from "react-redux";
import store from "./store/index.js";

const route = createBrowserRouter([
  // Pages inside the shared layout (Navbar + Footer come from App)
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Homepage /> }, // "/"
      { path: "menu", element: <Menupage /> },
      { path: "deals", element: <Dealspage /> },
      { path: "contact", element: <Contactpage /> },
      { path: "cart", element: <Cartpage /> },
    ],
  },

  // Full-screen pages with their own layout (split image + form), no Navbar or Footer
  { path: "/login", element: <Loginpage /> },
  { path: "/signup", element: <Signuppage /> },
]);
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={route}>{/* <App /> */}</RouterProvider>
  </Provider>,
);
