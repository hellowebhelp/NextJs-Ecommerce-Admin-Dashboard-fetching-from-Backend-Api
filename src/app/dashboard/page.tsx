"use client";

import { DollarSign, ShoppingCart, TrendingUp, Users } from "lucide-react";
import StatCard from "@/src/components/StatCard";

export default function Dashboard() {
  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-white shadow-sm p-6 flex justify-between items-center border-b border-gray-200">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Dashboard</h2>
          <p className="text-gray-500 mt-1">Welcome back to your dashboard</p>
        </div>
        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
          AD
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 overflow-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Revenue"
            value="$24,580"
            icon={<DollarSign className="w-8 h-8" />}
            color="bg-blue-500"
            change="+12.5% from last month"
          />
          <StatCard
            title="Total Products"
            value="1,250"
            icon={<ShoppingCart className="w-8 h-8" />}
            color="bg-green-500"
            change="+5 new products"
          />
          <StatCard
            title="Total Orders"
            value="892"
            icon={<TrendingUp className="w-8 h-8" />}
            color="bg-purple-500"
            change="+8.2% increase"
          />
          <StatCard
            title="Active Customers"
            value="3,420"
            icon={<Users className="w-8 h-8" />}
            color="bg-orange-500"
            change="+22 new customers"
          />
        </div>

        {/* Charts Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Sales Overview</h3>
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400">
              <p>Chart placeholder - Add your chart library here</p>
            </div>
          </div>

          <div className="card">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Orders</h3>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-semibold text-gray-800">Order #{1000 + item}</p>
                    <p className="text-sm text-gray-500">2 hours ago</p>
                  </div>
                  <span className="badge badge-success">Completed</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
