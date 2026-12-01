import React from "react";
import Sidebar from "../../components/Admin/Sidebar";
import OrderManagement from "../../components/Admin/OrderManagement";

const OrderPage = () => {
  return (
    <div className="min-h-screen bg-bun-100 lg:flex">
      <Sidebar />

      {/* min-w-0 lets wide tables and cards shrink instead of pushing the page sideways */}
      <main className="min-w-0 flex-1">
        <OrderManagement></OrderManagement>
      </main>
    </div>
  );
};

export default OrderPage;
