import React from "react";
import TableManagement from "../../components/Admin/TableManagement";
import Sidebar from "../../components/Admin/Sidebar";

const TableManagment = () => {
  return (
    <div className="min-h-screen bg-bun-100 lg:flex">
      <Sidebar />

      {/* min-w-0 lets wide tables and cards shrink instead of pushing the page sideways */}
      <main className="min-w-0 flex-1">
        <TableManagement></TableManagement>
      </main>
    </div>
  );
};

export default TableManagment;
