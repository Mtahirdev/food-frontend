import React from "react";
import Sales from "../../components/Admin/Sales";
import Sidebar from "../../components/Admin/Sidebar";

const SalesPage = () => {
  return (
    <div className="min-h-screen bg-bun-100 lg:flex">
      <Sidebar />

      {/* min-w-0 lets wide tables and cards shrink instead of pushing the page sideways */}
      <main className="min-w-0 flex-1">
        <Sales></Sales>
      </main>
    </div>
  );
};

export default SalesPage;
