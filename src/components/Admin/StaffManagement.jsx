import React, { useState } from "react";
import {
  FiPlus,
  FiTrash2,
  FiPower,
  FiUsers,
  FiSearch,
  FiUser,
  FiMail,
  FiPhone,
  FiBriefcase,
  FiX,
} from "react-icons/fi";

const initialStaff = [
  {
    id: 1,
    name: "Ali Ahmed",
    email: "ali@gmail.com",
    phone: "03001234567",
    role: "Chef",
    salary: 35000,
    active: true,
  },
  {
    id: 2,
    name: "Usman Khan",
    email: "usman@gmail.com",
    phone: "03011234567",
    role: "Waiter",
    salary: 25000,
    active: true,
  },
  {
    id: 3,
    name: "Sara Malik",
    email: "sara@gmail.com",
    phone: "03021234567",
    role: "Manager",
    salary: 50000,
    active: false,
  },
  {
    id: 4,
    name: "Hamza Ali",
    email: "hamza@gmail.com",
    phone: "03031234567",
    role: "Cashier",
    salary: 30000,
    active: true,
  },
];

const StaffManagement = () => {
  const [staff, setStaff] = useState(initialStaff);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Waiter",
    salary: "",
  });

  // Statistics
  const activeStaff = staff.filter((item) => item.active).length;
  const inactiveStaff = staff.length - activeStaff;

  // Add Staff
  const handleAddStaff = (e) => {
    e.preventDefault();

    const newStaff = {
      id: Date.now(),
      ...formData,
      salary: Number(formData.salary),
      active: true,
    };

    setStaff((prev) => [...prev, newStaff]);

    setFormData({
      name: "",
      email: "",
      phone: "",
      role: "Waiter",
      salary: "",
    });

    setShowForm(false);
  };

  // Delete Staff
  const handleDeleteStaff = (id) => {
    setStaff((prev) => prev.filter((item) => item.id !== id));
  };

  // Toggle Staff Availability
  const handleToggleStaff = (id) => {
    setStaff((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item,
      ),
    );
  };

  // Search and Filter
  const filteredStaff = staff.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase());

    const matchesRole = roleFilter === "all" || item.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-bun-100 p-4 sm:p-6 lg:p-8 text-patty-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Staff Management</h1>
          <p className="text-sm text-patty-700/60 mt-1">
            Manage your restaurant employees and availability.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center justify-center gap-2 bg-ketchup-500 hover:bg-ketchup-600 text-white px-5 py-3 rounded-xl font-semibold transition"
        >
          {showForm ? <FiX /> : <FiPlus />}
          {showForm ? "Close Form" : "Add Staff"}
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard title="Total Staff" value={staff.length} icon={<FiUsers />} />

        <StatCard title="Active Staff" value={activeStaff} icon={<FiUser />} />

        <StatCard
          title="Inactive Staff"
          value={inactiveStaff}
          icon={<FiPower />}
        />
      </div>

      {/* Add Staff Form */}
      {showForm && (
        <div className="bg-white border border-bun-200 rounded-2xl p-5 sm:p-6 mb-8 shadow-sm">
          <h2 className="text-lg font-bold mb-5">Add New Staff Member</h2>

          <form
            onSubmit={handleAddStaff}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="border border-bun-200 rounded-xl px-4 py-3 outline-none focus:border-ketchup-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="border border-bun-200 rounded-xl px-4 py-3 outline-none focus:border-ketchup-500"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleInputChange}
              required
              className="border border-bun-200 rounded-xl px-4 py-3 outline-none focus:border-ketchup-500"
            />

            <select
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              className="border border-bun-200 rounded-xl px-4 py-3 outline-none focus:border-ketchup-500 bg-white"
            >
              <option value="Waiter">Waiter</option>
              <option value="Chef">Chef</option>
              <option value="Manager">Manager</option>
              <option value="Cashier">Cashier</option>
              <option value="Delivery">Delivery Staff</option>
            </select>

            <input
              type="number"
              name="salary"
              placeholder="Monthly Salary (Rs.)"
              value={formData.salary}
              onChange={handleInputChange}
              min="1"
              required
              className="border border-bun-200 rounded-xl px-4 py-3 outline-none focus:border-ketchup-500"
            />

            <button
              type="submit"
              className="bg-ketchup-500 hover:bg-ketchup-600 text-white rounded-xl px-5 py-3 font-semibold transition"
            >
              <FiPlus className="inline mr-2" />
              Save Staff
            </button>
          </form>
        </div>
      )}

      {/* Search and Filter */}
      <div className="bg-white border border-bun-200 rounded-2xl p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-patty-700/50" />

            <input
              type="text"
              placeholder="Search staff by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-bun-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-ketchup-500"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="sm:w-52 border border-bun-200 rounded-xl px-4 py-3 outline-none focus:border-ketchup-500 bg-white"
          >
            <option value="all">All Roles</option>
            <option value="Manager">Manager</option>
            <option value="Chef">Chef</option>
            <option value="Waiter">Waiter</option>
            <option value="Cashier">Cashier</option>
            <option value="Delivery">Delivery Staff</option>
          </select>
        </div>
      </div>

      {/* Staff List Header */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold">All Staff Members</h2>
        <span className="text-sm text-patty-700/60">
          {filteredStaff.length} Members
        </span>
      </div>

      {/* Staff Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredStaff.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-bun-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
          >
            {/* Card Header */}
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-mustard-100 text-mustard-700 flex items-center justify-center text-xl font-bold">
                  {item.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-xs text-patty-700/60">{item.role}</p>
                </div>
              </div>

              <span
                className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                  item.active
                    ? "bg-lettuce-400/15 text-lettuce-600"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {item.active ? "Active" : "Inactive"}
              </span>
            </div>

            {/* Staff Details */}
            <div className="space-y-3 text-sm text-patty-700/70">
              <div className="flex items-center gap-3">
                <FiMail className="text-ketchup-500 shrink-0" />
                <span className="break-all">{item.email}</span>
              </div>

              <div className="flex items-center gap-3">
                <FiPhone className="text-ketchup-500 shrink-0" />
                <span>{item.phone}</span>
              </div>

              <div className="flex items-center gap-3">
                <FiBriefcase className="text-ketchup-500 shrink-0" />
                <span>Rs. {item.salary.toLocaleString("en-PK")} / month</span>
              </div>
            </div>

            {/* Actions */}
            <div className="border-t border-bun-200 mt-5 pt-4 flex justify-between gap-3">
              <button
                onClick={() => handleToggleStaff(item.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition ${
                  item.active
                    ? "bg-lettuce-500 text-white hover:bg-lettuce-600"
                    : "bg-patty-700 text-white hover:bg-patty-800"
                }`}
              >
                <FiPower />
                {item.active ? "ON" : "OFF"}
              </button>

              <button
                onClick={() => handleDeleteStaff(item.id)}
                className="px-4 py-2.5 rounded-xl bg-ketchup-50 text-ketchup-500 hover:bg-ketchup-500 hover:text-white transition"
                title="Delete Staff"
              >
                <FiTrash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredStaff.length === 0 && (
        <div className="bg-white border border-bun-200 rounded-2xl p-12 text-center">
          <FiUsers className="text-4xl text-bun-500 mx-auto mb-3" />
          <h3 className="font-bold text-lg">No Staff Found</h3>
          <p className="text-sm text-patty-700/60 mt-1">
            Try another search or add a new staff member.
          </p>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <div className="bg-white border border-bun-200 rounded-2xl p-5 shadow-sm">
    <div className="flex justify-between items-center">
      <p className="text-sm text-patty-700/60">{title}</p>
      <div className="p-3 rounded-xl bg-ketchup-50 text-ketchup-500 text-xl">
        {icon}
      </div>
    </div>

    <h2 className="text-3xl font-bold mt-3">{value}</h2>
  </div>
);

export default StaffManagement;
