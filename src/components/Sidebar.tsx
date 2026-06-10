"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, LogOut, BarChart3, Package, Users, ShoppingCart } from "lucide-react";
import NavItem from "./NavItem";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  const navItems = [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: <BarChart3 className="w-6 h-6" />,
    },
    {
      label: "Products",
      href: "/products",
      icon: <Package className="w-6 h-6" />,
    },
    {
      label: "Customers",
      href: "/customers",
      icon: <Users className="w-6 h-6" />,
    },
    {
      label: "Orders",
      href: "/orders",
      icon: <ShoppingCart className="w-6 h-6" />,
    },
  ];

  return (
    <div
      className={`${
        isOpen ? "w-64" : "w-20"
      } bg-blue-900 text-white transition-all duration-300 flex flex-col`}
    >
      {/* Header */}
      <div className="p-6 flex items-center justify-between border-b border-blue-800">
        {isOpen && <h1 className="text-2xl font-bold">ShopHub</h1>}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 hover:bg-blue-800 rounded transition"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-2 py-6">
        {navItems.map((item) => (
          <NavItem
            key={item.href}
            label={item.label}
            href={item.href}
            icon={item.icon}
            isOpen={isOpen}
          />
        ))}
      </nav>

      {/* Logout */}
      <div className="p-6 border-t border-blue-800">
        <button className="w-full flex items-center space-x-3 p-2 hover:bg-blue-800 rounded transition text-blue-100">
          <LogOut className="w-6 h-6" />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
}
