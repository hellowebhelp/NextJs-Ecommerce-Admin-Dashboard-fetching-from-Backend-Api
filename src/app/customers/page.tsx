"use client";

import { Search, Mail, Phone } from "lucide-react";
import { useState } from "react";

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  joinDate: string;
}

const customerData: Customer[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    totalOrders: 12,
    totalSpent: 1299.99,
    joinDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+1 (555) 234-5678",
    totalOrders: 8,
    totalSpent: 899.99,
    joinDate: "2023-03-22",
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike@example.com",
    phone: "+1 (555) 345-6789",
    totalOrders: 15,
    totalSpent: 2199.99,
    joinDate: "2022-11-10",
  },
  {
    id: 4,
    name: "Sarah Williams",
    email: "sarah@example.com",
    phone: "+1 (555) 456-7890",
    totalOrders: 5,
    totalSpent: 449.99,
    joinDate: "2024-02-05",
  },
  {
    id: 5,
    name: "Tom Brown",
    email: "tom@example.com",
    phone: "+1 (555) 567-8901",
    totalOrders: 22,
    totalSpent: 3299.99,
    joinDate: "2023-06-18",
  },
];

export default function CustomersPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCustomers = customerData.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-white shadow-sm p-6 border-b border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800">Customers</h2>
        <p className="text-gray-500 mt-1">Manage your customer base</p>
      </div>

      {/* Content */}
      <div className="p-6 overflow-auto">
        <div className="card">
          {/* Search Bar */}
          <div className="mb-6 pb-6 border-b border-gray-200">
            <div className="flex-1 max-w-xs">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search customers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Total Customers</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {customerData.length}
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Total Revenue</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                ${customerData
                  .reduce((sum, c) => sum + c.totalSpent, 0)
                  .toFixed(2)}
              </p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Avg. Orders Per Customer</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">
                {(
                  customerData.reduce((sum, c) => sum + c.totalOrders, 0) /
                  customerData.length
                ).toFixed(1)}
              </p>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="table-cell text-left text-sm font-semibold text-gray-700">
                    Name
                  </th>
                  <th className="table-cell text-left text-sm font-semibold text-gray-700">
                    Email
                  </th>
                  <th className="table-cell text-left text-sm font-semibold text-gray-700">
                    Phone
                  </th>
                  <th className="table-cell text-center text-sm font-semibold text-gray-700">
                    Orders
                  </th>
                  <th className="table-cell text-right text-sm font-semibold text-gray-700">
                    Total Spent
                  </th>
                  <th className="table-cell text-left text-sm font-semibold text-gray-700">
                    Join Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-gray-500">
                      No customers found
                    </td>
                  </tr>
                ) : (
                  filteredCustomers.map((customer) => (
                    <tr key={customer.id} className="hover:bg-gray-50 transition">
                      <td className="table-cell text-gray-900 font-medium">
                        {customer.name}
                      </td>
                      <td className="table-cell text-gray-600">
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span>{customer.email}</span>
                        </div>
                      </td>
                      <td className="table-cell text-gray-600">
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span>{customer.phone}</span>
                        </div>
                      </td>
                      <td className="table-cell text-center text-gray-900 font-semibold">
                        {customer.totalOrders}
                      </td>
                      <td className="table-cell text-right text-gray-900 font-semibold">
                        ${customer.totalSpent.toFixed(2)}
                      </td>
                      <td className="table-cell text-gray-600">
                        {new Date(customer.joinDate).toLocaleDateString()}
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
