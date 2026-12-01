import React, { useMemo, useState } from "react";
import {
  FiTrendingUp,
  FiTrendingDown,
  FiShoppingBag,
  FiDollarSign,
  FiCreditCard,
  FiUsers,
  FiCalendar,
  FiArrowUpRight,
  FiArrowDownRight,
  FiDownload,
} from "react-icons/fi";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

// Generate sample sales data for the last 30 days
const generateSalesData = () => {
  return Array.from({ length: 30 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - index));

    const online = 2500 + ((index * 137) % 5000);
    const restaurant = 3500 + ((index * 211) % 6500);

    return {
      date: date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
      }),
      online,
      restaurant,
      revenue: online + restaurant,
      orders: 8 + ((index * 7) % 20),
    };
  });
};

const salesData = generateSalesData();

const transactions = [
  {
    id: "#ORD-1001",
    customer: "Ali Ahmed",
    type: "Online",
    amount: 1850,
    payment: "JazzCash",
    status: "Completed",
    date: "30 Nov 2026",
  },
  {
    id: "#ORD-1002",
    customer: "Usman Khan",
    type: "Restaurant",
    amount: 2450,
    payment: "Cash",
    status: "Completed",
    date: "30 Nov 2026",
  },
  {
    id: "#ORD-1003",
    customer: "Sara Malik",
    type: "Online",
    amount: 3200,
    payment: "EasyPaisa",
    status: "Completed",
    date: "29 Nov 2026",
  },
  {
    id: "#ORD-1004",
    customer: "Hamza Ali",
    type: "Restaurant",
    amount: 2100,
    payment: "Cash",
    status: "Pending",
    date: "29 Nov 2026",
  },
  {
    id: "#ORD-1005",
    customer: "Ayesha Noor",
    type: "Online",
    amount: 1750,
    payment: "Card",
    status: "Completed",
    date: "28 Nov 2026",
  },
];

const topProducts = [
  { name: "Zinger Burger", sold: 245, revenue: 122500 },
  { name: "Chicken Pizza", sold: 198, revenue: 198000 },
  { name: "French Fries", sold: 175, revenue: 52500 },
  { name: "Beef Burger", sold: 142, revenue: 99400 },
  { name: "Cold Drink", sold: 120, revenue: 18000 },
];

const paymentData = [
  { name: "Cash", value: 45 },
  { name: "JazzCash", value: 25 },
  { name: "EasyPaisa", value: 20 },
  { name: "Card", value: 10 },
];

const COLORS = ["#c8281f", "#e8b23a", "#3a8a5a", "#b89868"];

const Sales = () => {
  const [period, setPeriod] = useState("30");
  const [category, setCategory] = useState("all");

  // Filter sales according to selected period
  const filteredData = useMemo(() => {
    const days = Number(period);
    return salesData.slice(-days);
  }, [period]);

  // Calculate revenue according to category
  const totalRevenue = filteredData.reduce(
    (sum, item) =>
      sum +
      (category === "online"
        ? item.online
        : category === "restaurant"
          ? item.restaurant
          : item.revenue),
    0,
  );

  const totalOrders = filteredData.reduce((sum, item) => sum + item.orders, 0);

  const onlineRevenue = filteredData.reduce(
    (sum, item) => sum + item.online,
    0,
  );

  const restaurantRevenue = filteredData.reduce(
    (sum, item) => sum + item.restaurant,
    0,
  );

  const averageOrder = totalOrders ? Math.round(totalRevenue / totalOrders) : 0;

  const chartData = filteredData.map((item) => ({
    ...item,
    displayRevenue:
      category === "online"
        ? item.online
        : category === "restaurant"
          ? item.restaurant
          : item.revenue,
  }));

  const formatCurrency = (value) =>
    `Rs. ${Number(value).toLocaleString("en-PK")}`;

  return (
    <div className="min-h-screen bg-bun-100 p-4 sm:p-6 lg:p-8 text-patty-800">
      {/* Header */}
      <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Sales & Analytics</h1>
          <p className="text-sm text-patty-700/60 mt-1">
            Track your restaurant revenue, orders and performance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-bun-200 px-4 py-2.5 rounded-xl text-sm">
            <FiCalendar className="text-ketchup-500" />
            Last {period} Days
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-ketchup-500 hover:bg-ketchup-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition"
          >
            <FiDownload />
            Export / Print
          </button>
        </div>
      </header>

      {/* Period and Category Filters */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between mb-6">
        <div className="flex flex-wrap gap-2">
          {[
            { label: "7 Days", value: "7" },
            { label: "15 Days", value: "15" },
            { label: "30 Days", value: "30" },
          ].map((item) => (
            <button
              key={item.value}
              onClick={() => setPeriod(item.value)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                period === item.value
                  ? "bg-ketchup-500 text-white"
                  : "bg-white border border-bun-200 text-patty-700 hover:border-ketchup-500"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-white border border-bun-200 rounded-xl px-4 py-2.5 outline-none focus:border-ketchup-500 text-sm"
        >
          <option value="all">All Sales</option>
          <option value="online">Online Sales</option>
          <option value="restaurant">Restaurant Sales</option>
        </select>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          icon={<FiDollarSign />}
          growth="+12.5%"
          positive
        />

        <StatCard
          title="Total Orders"
          value={totalOrders.toLocaleString("en-PK")}
          icon={<FiShoppingBag />}
          growth="+8.2%"
          positive
        />

        <StatCard
          title="Average Order Value"
          value={formatCurrency(averageOrder)}
          icon={<FiTrendingUp />}
          growth="+5.4%"
          positive
        />

        <StatCard
          title="Online Revenue"
          value={formatCurrency(onlineRevenue)}
          icon={<FiCreditCard />}
          growth="Online sales"
          positive
        />
      </div>

      {/* Revenue Chart */}
      <div className="bg-white border border-bun-200 rounded-2xl p-4 sm:p-6 mb-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold">Revenue Overview</h2>
            <p className="text-xs sm:text-sm text-patty-700/60 mt-1">
              Daily revenue for the selected period
            </p>
          </div>

          <div className="text-xl font-bold text-ketchup-500">
            {formatCurrency(totalRevenue)}
          </div>
        </div>

        <div className="w-full h-[280px] sm:h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="revenueGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#c8281f" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#c8281f" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#efe6d8"
                vertical={false}
              />

              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
                interval="preserveStartEnd"
              />

              <YAxis
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
                width={55}
                tickFormatter={(value) =>
                  value >= 1000 ? `${value / 1000}k` : value
                }
              />

              <Tooltip
                formatter={(value) => [formatCurrency(value), "Revenue"]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #efe6d8",
                }}
              />

              {category === "all" ? (
                <>
                  <Legend />

                  <Area
                    type="monotone"
                    dataKey="online"
                    name="Online"
                    stroke="#c8281f"
                    fill="url(#revenueGradient)"
                    strokeWidth={2}
                  />

                  <Area
                    type="monotone"
                    dataKey="restaurant"
                    name="Restaurant"
                    stroke="#3a8a5a"
                    fill="transparent"
                    strokeWidth={2}
                  />
                </>
              ) : (
                <Area
                  type="monotone"
                  dataKey="displayRevenue"
                  name="Revenue"
                  stroke="#c8281f"
                  fill="url(#revenueGradient)"
                  strokeWidth={2.5}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sales Comparison and Payment Methods */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        {/* Sales Comparison */}
        <div className="bg-white border border-bun-200 rounded-2xl p-4 sm:p-6 shadow-sm">
          <h2 className="text-lg font-bold">Sales Comparison</h2>
          <p className="text-sm text-patty-700/60 mt-1 mb-5">
            Online vs restaurant revenue
          </p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-ketchup-50 rounded-xl p-4">
              <p className="text-xs text-patty-700/60">Online Sales</p>
              <h3 className="font-bold text-lg mt-1 text-ketchup-600">
                {formatCurrency(onlineRevenue)}
              </h3>
            </div>

            <div className="bg-lettuce-400/10 rounded-xl p-4">
              <p className="text-xs text-patty-700/60">Restaurant Sales</p>
              <h3 className="font-bold text-lg mt-1 text-lettuce-600">
                {formatCurrency(restaurantRevenue)}
              </h3>
            </div>
          </div>

          <div className="w-full h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={filteredData}
                margin={{ top: 5, right: 5, left: -15, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#efe6d8"
                  vertical={false}
                />

                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10 }}
                  interval="preserveStartEnd"
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{ fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip formatter={(value) => formatCurrency(value)} />

                <Legend />

                <Bar
                  dataKey="online"
                  name="Online"
                  fill="#c8281f"
                  radius={[4, 4, 0, 0]}
                />

                <Bar
                  dataKey="restaurant"
                  name="Restaurant"
                  fill="#3a8a5a"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white border border-bun-200 rounded-2xl p-4 sm:p-6 shadow-sm">
          <h2 className="text-lg font-bold">Payment Methods</h2>
          <p className="text-sm text-patty-700/60 mt-1">
            Order payment distribution
          </p>

          <div className="h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                  stroke="none"
                >
                  {paymentData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index]} />
                  ))}
                </Pie>

                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xs text-patty-700/60">Payments</span>
              <span className="text-2xl font-bold">100%</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {paymentData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: COLORS[index] }}
                />
                <span className="text-sm text-patty-700">{item.name}</span>
                <span className="text-sm font-bold ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Selling Products */}
      <div className="bg-white border border-bun-200 rounded-2xl p-4 sm:p-6 mb-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-bold">Top Selling Products</h2>
          <p className="text-sm text-patty-700/60 mt-1">
            Best performing food items
          </p>
        </div>

        <div className="w-full h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={topProducts}
              layout="vertical"
              margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#efe6d8"
                horizontal={false}
              />

              <XAxis
                type="number"
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                dataKey="name"
                type="category"
                width={100}
                tick={{ fontSize: 11, fill: "#2e2622" }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip formatter={(value) => [`${value} items`, "Sold"]} />

              <Bar
                dataKey="sold"
                name="Items Sold"
                fill="#e8b23a"
                radius={[0, 8, 8, 0]}
                barSize={22}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white border border-bun-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 sm:p-6 flex flex-wrap justify-between items-center gap-3">
          <div>
            <h2 className="text-lg font-bold">Recent Transactions</h2>
            <p className="text-sm text-patty-700/60 mt-1">
              Latest restaurant sales
            </p>
          </div>

          <span className="text-sm font-semibold text-ketchup-600">
            {transactions.length} Transactions
          </span>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-bun-100 text-patty-700">
              <tr>
                <th className="px-5 py-4 font-semibold">Order ID</th>
                <th className="px-5 py-4 font-semibold">Customer</th>
                <th className="px-5 py-4 font-semibold">Type</th>
                <th className="px-5 py-4 font-semibold">Payment</th>
                <th className="px-5 py-4 font-semibold">Amount</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-bun-200">
              {transactions.map((item) => (
                <tr key={item.id} className="hover:bg-bun-100/50 transition">
                  <td className="px-5 py-4 font-bold text-ketchup-600">
                    {item.id}
                  </td>

                  <td className="px-5 py-4 font-medium">{item.customer}</td>

                  <td className="px-5 py-4">{item.type}</td>

                  <td className="px-5 py-4">{item.payment}</td>

                  <td className="px-5 py-4 font-bold">
                    {formatCurrency(item.amount)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                        item.status === "Completed"
                          ? "bg-lettuce-400/15 text-lettuce-600"
                          : "bg-mustard-100 text-mustard-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-patty-700/60">{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Reusable Statistics Card
const StatCard = ({ title, value, icon, growth, positive }) => {
  return (
    <div className="bg-white border border-bun-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <p className="text-sm text-patty-700/60 font-medium">{title}</p>

        <div className="p-3 rounded-xl bg-ketchup-50 text-ketchup-500 text-xl">
          {icon}
        </div>
      </div>

      <h2 className="text-xl sm:text-2xl font-bold mt-4 break-words">
        {value}
      </h2>

      <div className="flex items-center gap-1 mt-3 text-xs font-semibold">
        {positive ? (
          <FiArrowUpRight className="text-lettuce-500" />
        ) : (
          <FiArrowDownRight className="text-ketchup-500" />
        )}

        <span className={positive ? "text-lettuce-600" : "text-ketchup-600"}>
          {growth}
        </span>
        <span className="text-patty-700/50 font-normal">
          vs previous period
        </span>
      </div>
    </div>
  );
};

export default Sales;
