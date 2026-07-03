import { useEffect, useState } from "react";
import API from "../../api";

import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";
import StatCard from "../../components/admin/StatCard";

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    revenue: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get("/admin/stats");
      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-8">
          <div className="grid md:grid-cols-4 gap-6">
            <StatCard
              title="Users"
              value={stats.totalUsers}
              color="bg-blue-600"
            />

            <StatCard
              title="Products"
              value={stats.totalProducts}
              color="bg-green-600"
            />

            <StatCard
              title="Orders"
              value={stats.totalOrders}
              color="bg-yellow-500"
            />

            <StatCard
              title="Revenue"
              value={`₹${stats.revenue}`}
              color="bg-purple-600"
            />
          </div>

          <div className="mt-10 bg-white rounded-xl shadow p-8">
            <h2 className="text-2xl font-bold mb-4">
              Welcome to ShopSphere Admin Panel
            </h2>

            <p>
              Use the sidebar to manage products,
              users, orders and analytics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;