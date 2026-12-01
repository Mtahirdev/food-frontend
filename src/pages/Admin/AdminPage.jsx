import React from "react";
import Sidebar from "../../components/Admin/Sidebar";
import Dashboard from "../../components/Admin/Dashboard";

const AdminPage = () => {
  return (
    <div className="min-h-screen bg-bun-100 lg:flex">
      <Sidebar />

      {/* min-w-0 lets wide tables and cards shrink instead of pushing the page sideways */}
      <main className="min-w-0 flex-1">
        <Dashboard></Dashboard>
      </main>
    </div>
  );
};

export default AdminPage;
