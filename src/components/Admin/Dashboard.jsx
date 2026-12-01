import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiShoppingBag,
  FiUsers,
  FiArrowUpRight,
  FiBell,
  FiSend,
  FiClock,
  FiCheckCircle,
} from "react-icons/fi";
import { MdTableRestaurant, MdRestaurantMenu } from "react-icons/md";

const SAMPLE_STATS = {
  orders: 24,
  staff: 12,
  tables: 18,
  menuItems: 40,
};

// Sample waiter requests
const INITIAL_REQUESTS = [
  {
    id: 1,
    table: "Table 01",
    message: "Need a waiter",
    time: "2 minutes ago",
  },
  {
    id: 2,
    table: "Table 04",
    message: "Need the menu",
    time: "5 minutes ago",
  },
  {
    id: 3,
    table: "Table 08",
    message: "Need water",
    time: "Just now",
  },
];

const Dashboard = ({ stats = SAMPLE_STATS, basePath = "/admin" }) => {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);

  const cards = [
    {
      label: "Orders",
      value: stats.orders,
      hint: "View all orders",
      to: `${basePath}/orders`,
      icon: FiShoppingBag,
      iconClass: "bg-ketchup-100 text-ketchup-700",
    },
    {
      label: "Staff",
      value: stats.staff,
      hint: "Manage staff",
      to: `${basePath}/staff`,
      icon: FiUsers,
      iconClass: "bg-mustard-100 text-mustard-700",
    },
    {
      label: "Tables",
      value: stats.tables,
      hint: "Manage tables",
      to: `${basePath}/table`,
      icon: MdTableRestaurant,
      iconClass: "bg-lettuce-500/15 text-lettuce-600",
    },
    {
      label: "Menu items",
      value: stats.menuItems,
      hint: "Edit the menu",
      to: `${basePath}/menu`,
      icon: MdRestaurantMenu,
      iconClass: "bg-bun-200 text-patty-800",
    },
  ];

  // Send / Complete waiter request
  const handleSendRequest = (id) => {
    setRequests((prev) => prev.filter((request) => request.id !== id));
  };

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      {/* Dashboard Header */}
      <header className="mb-6 sm:mb-8">
        <h1 className="text-2xl font-bold text-patty-800 sm:text-3xl">
          Dashboard
        </h1>
        <p className="mt-1 text-patty-700">
          A quick look at your restaurant. Tap a card to open it.
        </p>
      </header>

      {/* Dashboard Cards */}
      <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
        {cards.map(({ label, value, hint, to, icon: Icon, iconClass }) => (
          <li key={label}>
            <Link
              to={to}
              className="group flex h-full flex-col gap-5 rounded-2xl border border-bun-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-ketchup-500 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500 sm:p-6"
            >
              <div className="flex items-start justify-between">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-full text-2xl ${iconClass}`}
                >
                  <Icon aria-hidden="true" />
                </span>

                <FiArrowUpRight
                  aria-hidden="true"
                  className="text-xl text-patty-700 transition group-hover:text-ketchup-600"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-patty-700">{label}</p>

                <p className="mt-1 text-4xl font-extrabold tabular-nums text-patty-800">
                  {Number(value).toLocaleString("en-US")}
                </p>
              </div>

              <p className="mt-auto text-sm font-semibold text-ketchup-600 group-hover:underline">
                {hint}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      {/* Waiter Requests */}
      <section className="mt-8 sm:mt-10">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-bold text-patty-800">
                Waiter Requests
              </h2>

              {requests.length > 0 && (
                <span className="flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-ketchup-500 text-white text-xs font-bold">
                  {requests.length}
                </span>
              )}
            </div>

            <p className="text-sm text-patty-700 mt-1">
              Customers requesting assistance at their tables.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-mustard-100 text-mustard-700 px-3 py-2 rounded-xl text-sm font-semibold">
            <FiBell />
            Pending Requests
          </div>
        </div>

        {/* Requests Container */}
        <div className="bg-white border border-bun-200 rounded-2xl overflow-hidden shadow-sm">
          {requests.length > 0 ? (
            <div className="divide-y divide-bun-200">
              {requests.map((request) => (
                <div
                  key={request.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 hover:bg-bun-100/50 transition"
                >
                  {/* Request Information */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-ketchup-50 text-ketchup-500 flex items-center justify-center text-2xl">
                      <MdTableRestaurant />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-bold text-patty-800">
                        {request.table}
                      </h3>

                      <p className="text-sm text-patty-700 mt-0.5">
                        {request.message}
                      </p>

                      <div className="flex items-center gap-1.5 text-xs text-patty-700/60 mt-2">
                        <FiClock />
                        {request.time}
                      </div>
                    </div>
                  </div>

                  {/* Send Button */}
                  <button
                    type="button"
                    onClick={() => handleSendRequest(request.id)}
                    className="flex items-center justify-center gap-2 bg-lettuce-500 hover:bg-lettuce-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition sm:w-auto w-full"
                  >
                    <FiSend />
                    Send
                  </button>
                </div>
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="py-12 px-4 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-lettuce-400/15 text-lettuce-600 flex items-center justify-center text-2xl mb-3">
                <FiCheckCircle />
              </div>

              <h3 className="font-bold text-patty-800">
                All Requests Completed!
              </h3>

              <p className="text-sm text-patty-700/60 mt-1">
                There are no pending waiter requests.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
