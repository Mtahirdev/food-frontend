import React, { useState } from "react";
import {
  FiShoppingBag,
  FiMonitor,
  FiCoffee,
  FiSearch,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiEye,
  FiUser,
  FiMapPin,
  FiFilter,
} from "react-icons/fi";

const initialOrders = [
  {
    id: "#ORD-1001",
    customer: "Ali Ahmed",
    items: ["2x Zinger Burger", "1x Fries", "2x Cold Drink"],
    total: 1850,
    type: "online",
    status: "Pending",
    date: "30 Nov 2026",
    time: "01:30 PM",
  },
  {
    id: "#ORD-1002",
    customer: "Usman Khan",
    items: ["1x Beef Burger", "2x Pizza"],
    total: 2450,
    type: "restaurant",
    status: "Preparing",
    date: "30 Nov 2026",
    time: "01:45 PM",
  },
  {
    id: "#ORD-1003",
    customer: "Sara Malik",
    items: ["2x Chicken Pizza", "1x Pasta"],
    total: 3200,
    type: "online",
    status: "Completed",
    date: "30 Nov 2026",
    time: "12:50 PM",
  },
  {
    id: "#ORD-1004",
    customer: "Hamza Ali",
    items: ["3x Zinger Burger", "2x Fries"],
    total: 2100,
    type: "restaurant",
    status: "Pending",
    date: "30 Nov 2026",
    time: "02:00 PM",
  },
  {
    id: "#ORD-1005",
    customer: "Ayesha Noor",
    items: ["1x Cheese Pizza", "2x Juice"],
    total: 1750,
    type: "online",
    status: "Cancelled",
    date: "30 Nov 2026",
    time: "12:20 PM",
  },
  {
    id: "#ORD-1006",
    customer: "Ahmed Raza",
    items: ["2x Chicken Burger", "1x Pasta"],
    total: 1950,
    type: "restaurant",
    status: "Completed",
    date: "30 Nov 2026",
    time: "11:45 AM",
  },
];

const OrderManagement = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredOrders = orders.filter((order) => {
    const matchesCategory = category === "all" || order.type === category;

    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;

    return matchesCategory && matchesSearch && matchesStatus;
  });

  const updateStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status } : order)),
    );
  };

  const onlineCount = orders.filter((order) => order.type === "online").length;

  const restaurantCount = orders.filter(
    (order) => order.type === "restaurant",
  ).length;

  const pendingCount = orders.filter(
    (order) => order.status === "Pending",
  ).length;

  const getStatusStyle = (status) => {
    const styles = {
      Pending: "bg-mustard-100 text-mustard-700",
      Preparing: "bg-ketchup-50 text-ketchup-600",
      Completed: "bg-lettuce-400/15 text-lettuce-600",
      Cancelled: "bg-gray-100 text-gray-500",
    };

    return styles[status] || styles.Pending;
  };

  return (
    <div className="min-h-screen bg-bun-100 p-4 sm:p-6 lg:p-8 text-patty-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Order Management</h1>
          <p className="text-sm text-patty-700/60 mt-1">
            Manage and track all your restaurant orders.
          </p>
        </div>

        <div className="bg-ketchup-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 w-fit">
          <FiShoppingBag />
          <span className="font-semibold">Orders Dashboard</span>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Orders"
          value={orders.length}
          icon={<FiShoppingBag />}
        />

        <StatCard
          title="Online Orders"
          value={onlineCount}
          icon={<FiMonitor />}
        />

        <StatCard
          title="Restaurant Orders"
          value={restaurantCount}
          icon={<FiCoffee />}
        />

        <StatCard
          title="Pending Orders"
          value={pendingCount}
          icon={<FiClock />}
        />
      </div>

      {/* Category Tabs */}
      <div className="bg-white border border-bun-200 rounded-2xl p-2 flex flex-wrap gap-2 mb-6">
        {[
          { id: "all", label: "All Orders", count: orders.length },
          { id: "online", label: "Online Orders", count: onlineCount },
          {
            id: "restaurant",
            label: "Restaurant Orders",
            count: restaurantCount,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCategory(tab.id)}
            className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition ${
              category === tab.id
                ? "bg-ketchup-500 text-white"
                : "text-patty-700 hover:bg-bun-100"
            }`}
          >
            {tab.label}
            <span
              className={`text-xs px-2 py-0.5 rounded-full ${
                category === tab.id ? "bg-white/20" : "bg-bun-200"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="bg-white border border-bun-200 rounded-2xl p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-patty-700/50" />

            <input
              type="text"
              placeholder="Search order ID or customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 border border-bun-200 rounded-xl outline-none focus:border-ketchup-500"
            />
          </div>

          <div className="relative sm:w-52">
            <FiFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-patty-700/50 pointer-events-none" />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full appearance-none pl-11 pr-4 py-3 border border-bun-200 rounded-xl outline-none focus:border-ketchup-500 bg-white"
            >
              <option value="all">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Preparing">Preparing</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold">
          {category === "online"
            ? "Online Orders"
            : category === "restaurant"
              ? "Restaurant Orders"
              : "All Orders"}
        </h2>

        <span className="text-sm text-patty-700/60">
          {filteredOrders.length} Results
        </span>
      </div>

      {/* Order Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-5">
        {filteredOrders.map((order) => (
          <div
            key={order.id}
            className="bg-white border border-bun-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
          >
            {/* Card Header */}
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <p className="text-xs text-patty-700/50 mb-1">Order ID</p>
                <h3 className="font-bold text-lg">{order.id}</h3>
              </div>

              <span
                className={`text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap ${getStatusStyle(order.status)}`}
              >
                {order.status}
              </span>
            </div>

            {/* Customer */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-mustard-100 text-mustard-700 rounded-xl flex items-center justify-center">
                <FiUser size={20} />
              </div>

              <div>
                <p className="font-semibold">{order.customer}</p>
                <p className="text-xs text-patty-700/50">Customer</p>
              </div>
            </div>

            {/* Order Type */}
            <div className="flex items-center gap-2 mb-4">
              <span
                className={`p-2 rounded-lg ${
                  order.type === "online"
                    ? "bg-ketchup-50 text-ketchup-500"
                    : "bg-mustard-100 text-mustard-700"
                }`}
              >
                {order.type === "online" ? <FiMonitor /> : <FiCoffee />}
              </span>

              <span className="text-sm font-semibold">
                {order.type === "online" ? "Online Order" : "Restaurant Order"}
              </span>
            </div>

            {/* Items */}
            <div className="bg-bun-100 rounded-xl p-4 mb-4">
              <p className="text-xs font-bold text-patty-700/60 mb-3">
                ORDER ITEMS
              </p>

              <div className="space-y-2">
                {order.items.map((item, index) => (
                  <p key={index} className="text-sm text-patty-700">
                    {item}
                  </p>
                ))}
              </div>
            </div>

            {/* Date & Time */}
            <div className="flex items-center justify-between text-xs text-patty-700/60 mb-4">
              <span>{order.date}</span>
              <span>{order.time}</span>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between border-t border-bun-200 pt-4 mb-4">
              <span className="font-semibold">Total Amount</span>
              <span className="text-xl font-bold text-ketchup-500">
                Rs. {order.total.toLocaleString("en-PK")}
              </span>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                value={order.status}
                onChange={(e) => updateStatus(order.id, e.target.value)}
                className="flex-1 min-w-0 border border-bun-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-ketchup-500 bg-white"
              >
                <option value="Pending">Pending</option>
                <option value="Preparing">Preparing</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              <div className="flex gap-2">
                {order.status === "Pending" && (
                  <button
                    onClick={() => updateStatus(order.id, "Preparing")}
                    className="flex-1 px-3 py-2.5 rounded-xl bg-ketchup-500 text-white text-sm font-semibold hover:bg-ketchup-600 transition"
                  >
                    Accept
                  </button>
                )}

                {order.status === "Preparing" && (
                  <button
                    onClick={() => updateStatus(order.id, "Completed")}
                    className="flex-1 px-3 py-2.5 rounded-xl bg-lettuce-500 text-white text-sm font-semibold hover:bg-lettuce-600 transition"
                  >
                    Complete
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredOrders.length === 0 && (
        <div className="bg-white border border-bun-200 rounded-2xl p-12 text-center">
          <FiShoppingBag className="text-4xl text-bun-500 mx-auto mb-3" />

          <h3 className="font-bold text-lg">No Orders Found</h3>

          <p className="text-sm text-patty-700/60 mt-1">
            Try changing your search or filter.
          </p>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <div className="bg-white border border-bun-200 rounded-2xl p-5 shadow-sm">
    <div className="flex items-center justify-between">
      <p className="text-sm text-patty-700/60">{title}</p>
      <div className="p-3 bg-ketchup-50 text-ketchup-500 rounded-xl text-xl">
        {icon}
      </div>
    </div>

    <h2 className="text-3xl font-bold mt-3">{value}</h2>
  </div>
);

export default OrderManagement;
