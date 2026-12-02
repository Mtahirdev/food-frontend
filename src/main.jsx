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
import MenuPage from "./pages/Second/MenuPage.jsx";
import SecondCart from "./pages/Second/SecondCart.jsx";
import AdminPage from "./pages/Admin/AdminPage.jsx";
import AdminMenu from "./pages/Admin/AdminMenu.jsx";
import TableManagment from "./pages/Admin/TableManagment.jsx";
import OrderPage from "./pages/Admin/OrderPage.jsx";
import StaffPage from "./pages/Admin/StaffPage.jsx";
import SalesPage from "./pages/Admin/SalesPage.jsx";
import { Provider } from "react-redux";
import store from "./store/index.js";
import AdminLayout from "./pages/Admin/AdminLayout.jsx";
const route = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Homepage /> },
      { path: "menu", element: <Menupage /> },
      { path: "deals", element: <Dealspage /> },
      { path: "contact", element: <Contactpage /> },
      { path: "cart", element: <Cartpage /> },
      { path: "menu/:id", element: <MenuPage /> },
      { path: "menu/:id/cart", element: <SecondCart /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminPage /> },
      { path: "menu", element: <AdminMenu /> },
      { path: "table", element: <TableManagment /> },
      { path: "orders", element: <OrderPage /> },
      { path: "staff", element: <StaffPage /> },
      { path: "sales", element: <SalesPage /> },
    ],
  },
  { path: "/admin/login", element: <Loginpage /> },
  { path: "/resturant/:id", element: <MenuPage /> },
  { path: "/resturant/:id/cart", element: <SecondCart /> },
]);
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={route}></RouterProvider>
  </Provider>,
);

// ncaught Error: useSubmit must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.
