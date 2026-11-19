import { Outlet } from "react-router-dom";
import "./App.css";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <div>
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        <Outlet />
      </div>
    </>
  );
}

export default App;
