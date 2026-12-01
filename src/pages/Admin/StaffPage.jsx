import React from "react";
import Sidebar from "../../components/Admin/Sidebar";
import StaffManagement from "../../components/Admin/StaffManagement";

const StaffPage = () => {
  return (
    <div className="min-h-screen bg-bun-100 lg:flex">
      <Sidebar />

      {/* min-w-0 lets wide tables and cards shrink instead of pushing the page sideways */}
      <main className="min-w-0 flex-1">
        <StaffManagement></StaffManagement>
      </main>
    </div>
  );
};

export default StaffPage;
