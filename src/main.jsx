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
import MenuPage from "./pages/Second/MenuPage.jsx";
import SecondCart from "./pages/Second/SecondCart.jsx";
import AdminPage from "./pages/Admin/AdminPage.jsx";
import AdminMenu from "./pages/Admin/AdminMenu.jsx";
import TableManagment from "./pages/Admin/TableManagment.jsx";
import OrderPage from "./pages/Admin/OrderPage.jsx";
import StaffPage from "./pages/Admin/StaffPage.jsx";
import SalesPage from "./pages/Admin/SalesPage.jsx";

const route = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Homepage /> }, // "/"
      { path: "menu", element: <Menupage /> },
      { path: "deals", element: <Dealspage /> },
      { path: "contact", element: <Contactpage /> },
      { path: "cart", element: <Cartpage /> },
      { path: "menu/:id", element: <MenuPage /> },
      { path: "menu/:id/cart", element: <SecondCart /> },
      { path: "admin", element: <AdminPage /> },
      { path: "admin/menu", element: <AdminMenu /> },
      { path: "admin/table", element: <TableManagment /> },
      { path: "admin/orders", element: <OrderPage /> },
      { path: "admin/staff", element: <StaffPage /> },
      { path: "admin/sales", element: <SalesPage /> },
    ],
  },

  { path: "/login", element: <Loginpage /> },
  { path: "/signup", element: <Signuppage /> },
]);
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={route}>{/* <App /> */}</RouterProvider>
  </Provider>,
);
