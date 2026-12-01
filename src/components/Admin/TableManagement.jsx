import { useState } from "react";
import { FiPlus, FiTrash2, FiPower, FiUsers, FiGrid } from "react-icons/fi";

const initialTables = [
  { id: 1, name: "Table 01", capacity: 2, active: true },
  { id: 2, name: "Table 02", capacity: 4, active: false },
  { id: 3, name: "Table 03", capacity: 6, active: true },
  { id: 4, name: "Table 04", capacity: 4, active: true },
];

export default function TableManagement() {
  const [tables, setTables] = useState(initialTables);
  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState("4");

  const activeTables = tables.filter((table) => table.active).length;
  const inactiveTables = tables.length - activeTables;

  // Add Table
  const handleAddTable = (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    const newTable = {
      id: Date.now(),
      name: name.trim(),
      capacity: Number(capacity),
      active: true,
    };

    setTables((prev) => [...prev, newTable]);
    setName("");
    setCapacity("4");
  };

  // Delete Table
  const handleDeleteTable = (id) => {
    setTables((prev) => prev.filter((table) => table.id !== id));
  };

  // Toggle Active State
  const handleToggleTable = (id) => {
    setTables((prev) =>
      prev.map((table) =>
        table.id === id ? { ...table, active: !table.active } : table,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-bun-100 p-5 md:p-8 text-patty-800">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Table Management</h1>
          <p className="text-sm text-patty-700/60 mt-1">
            Manage your restaurant tables
          </p>
        </div>

        <FiGrid className="text-ketchup-500 text-3xl" />
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Stat title="Total Tables" value={tables.length} />
        <Stat title="Active Tables" value={activeTables} />
        <Stat title="Inactive Tables" value={inactiveTables} />
      </div>

      {/* Add Table Form */}
      <div className="bg-white rounded-2xl border border-bun-200 p-5 mb-8 shadow-sm">
        <h2 className="font-bold text-lg mb-4">Add New Table</h2>

        <form
          onSubmit={handleAddTable}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            placeholder="Enter table name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 min-w-0 border border-bun-200 rounded-xl px-4 py-3 outline-none focus:border-ketchup-500"
            required
          />

          <select
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="border border-bun-200 rounded-xl px-4 py-3 outline-none focus:border-ketchup-500"
          >
            {[2, 4, 6, 8, 10, 12].map((num) => (
              <option key={num} value={num}>
                {num} Seats
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-ketchup-500 hover:bg-ketchup-600 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            <FiPlus size={19} />
            Add Table
          </button>
        </form>
      </div>

      {/* Table Cards Header */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold">All Tables</h2>
        <span className="text-sm text-patty-700/60">
          {tables.length} Tables
        </span>
      </div>

      {/* Table Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {tables.map((table) => (
          <div
            key={table.id}
            className="bg-white border border-bun-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
          >
            <div className="flex justify-between items-center mb-5">
              <div className="bg-mustard-100 text-mustard-700 p-3 rounded-xl">
                <FiGrid size={23} />
              </div>

              <span
                className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                  table.active
                    ? "bg-lettuce-400/15 text-lettuce-600"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {table.active ? "Active" : "Inactive"}
              </span>
            </div>

            <h3 className="text-xl font-bold">{table.name}</h3>

            <div className="flex items-center gap-2 mt-2 text-sm text-patty-700/60">
              <FiUsers />
              {table.capacity} Seats
            </div>

            <div className="border-t border-bun-200 mt-5 pt-4 flex justify-between items-center gap-2">
              {/* ON / OFF */}
              <button
                type="button"
                onClick={() => handleToggleTable(table.id)}
                className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition ${
                  table.active
                    ? "bg-lettuce-500 text-white hover:bg-lettuce-600"
                    : "bg-patty-700 text-white hover:bg-patty-800"
                }`}
              >
                <FiPower />
                {table.active ? "ON" : "OFF"}
              </button>

              {/* Delete */}
              <button
                type="button"
                onClick={() => handleDeleteTable(table.id)}
                className="p-2.5 rounded-lg bg-ketchup-50 text-ketchup-500 hover:bg-ketchup-500 hover:text-white transition"
                title="Delete Table"
              >
                <FiTrash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {tables.length === 0 && (
        <div className="bg-white rounded-2xl p-12 text-center border border-bun-200">
          <FiGrid className="text-4xl text-bun-500 mx-auto mb-3" />
          <h3 className="font-bold text-lg">No Tables Found</h3>
          <p className="text-sm text-patty-700/60 mt-1">
            Add a new table to get started.
          </p>
        </div>
      )}
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div className="bg-white border border-bun-200 rounded-2xl p-5 shadow-sm">
      <p className="text-sm text-patty-700/60">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </div>
  );
}
