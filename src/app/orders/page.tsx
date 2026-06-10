"use client";

import { Search, Eye, Trash2 } from "lucide-react";
import { useState } from "react";

interface Order {
  id: number;
  orderNumber: string;
  customer: string;
  date: string;
  amount: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  items: number;
}

const orderData: Order[] = [
  {
    id: 1,
    orderNumber: "ORD-001234",
    customer: "John Doe",
    date: "2024-05-28",
    amount: 199.99,
    status: "delivered",
    items: 3,
  },
  {
    id: 2,
    orderNumber: "ORD-001235",
    customer: "Jane Smith",
    date: "2024-05-27",
    amount: 349.99,
    status: "shipped",
    items: 5,
  },
  {
    id: 3,
    orderNumber: "ORD-001236",
    customer: "Mike Johnson",
    date: "2024-05-26",
    amount: 89.99,
    status: "processing",
    items: 2,
  },
  {
    id: 4,
    orderNumber: "ORD-001237",
    customer: "Sarah Williams",
    date: "2024-05-25",
    amount: 249.99,
    status: "pending",
    items: 4,
  },
  {
    id: 5,
    orderNumber: "ORD-001238",
    customer: "Tom Brown",
    date: "2024-05-24",
    amount: 499.99,
    status: "delivered",
    items: 8,
  },
  {
    id: 6,
    orderNumber: "ORD-001239",
    customer: "Emily Davis",
    date: "2024-05-23",
    amount: 149.99,
    status: "cancelled",
    items: 2,
  },
];

const getStatusBadgeClass = (status: string) => {
  switch (status) {
    case "delivered":
      return "badge-success";
    case "shipped":
      return "badge-success";
    case "processing":
      return "badge-warning";
    case "pending":
      return "badge-warning";
    case "cancelled":
      return "badge-danger";
    default:
      return "badge-success";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "delivered":
      return "text-green-600";
    case "shipped":
      return "text-blue-600";
    case "processing":
      return "text-yellow-600";
    case "pending":
      return "text-gray-600";
    case "cancelled":
      return "text-red-600";
    default:
      return "text-gray-600";
  }
};

export default function OrdersPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredOrders = orderData.filter((o) =>
    o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: orderData.length,
    pending: orderData.filter((o) => o.status === "pending").length,
    delivered: orderData.filter((o) => o.status === "delivered").length,
    cancelled: orderData.filter((o) => o.status === "cancelled").length,
  };

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-white shadow-sm p-6 border-b border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800">Orders</h2>
        <p className="text-gray-500 mt-1">Manage and track your orders</p>
      </div>

      {/* Content */}
      <div className="p-6 overflow-auto">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <p className="text-gray-600 text-sm">Total Orders</p>
            <p className="text-3xl font-bold text-gray-800 mt-2">{stats.total}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <p className="text-gray-600 text-sm">Pending</p>
            <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.pending}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <p className="text-gray-600 text-sm">Delivered</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{stats.delivered}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <p className="text-gray-600 text-sm">Cancelled</p>
            <p className="text-3xl font-bold text-red-600 mt-2">{stats.cancelled}</p>
          </div>
        </div>

        <div className="card">
          {/* Search Bar */}
          <div className="mb-6 pb-6 border-b border-gray-200">
            <div className="flex-1 max-w-xs">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search orders..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="table-cell text-left text-sm font-semibold text-gray-700">
                    Order #
                  </th>
                  <th className="table-cell text-left text-sm font-semibold text-gray-700">
                    Customer
                  </th>
                  <th className="table-cell text-center text-sm font-semibold text-gray-700">
                    Items
                  </th>
                  <th className="table-cell text-right text-sm font-semibold text-gray-700">
                    Amount
                  </th>
                  <th className="table-cell text-center text-sm font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="table-cell text-left text-sm font-semibold text-gray-700">
                    Date
                  </th>
                  <th className="table-cell text-center text-sm font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-gray-500">
                      No orders found
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition">
                      <td className="table-cell text-gray-900 font-semibold">
                        {order.orderNumber}
                      </td>
                      <td className="table-cell text-gray-600">{order.customer}</td>
                      <td className="table-cell text-center text-gray-900 font-medium">
                        {order.items}
                      </td>
                      <td className="table-cell text-right text-gray-900 font-semibold">
                        ${order.amount.toFixed(2)}
                      </td>
                      <td className="table-cell text-center">
                        <span className={`badge ${getStatusBadgeClass(order.status)}`}>
                          {order.status.charAt(0).toUpperCase() +
                            order.status.slice(1)}
                        </span>
                      </td>
                      <td className="table-cell text-gray-600">
                        {new Date(order.date).toLocaleDateString()}
                      </td>
                      <td className="table-cell text-center">
                        <div className="flex justify-center space-x-2">
                          <button className="p-2 text-blue-600 hover:bg-blue-50 rounded transition">
                            <Eye className="w-5 h-5" />
                          </button>
                          <button className="p-2 text-red-600 hover:bg-red-50 rounded transition">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
