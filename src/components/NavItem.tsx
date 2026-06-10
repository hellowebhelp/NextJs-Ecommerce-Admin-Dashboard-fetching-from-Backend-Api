"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItemProps {
  label: string;
  href: string;
  icon: React.ReactNode;
  isOpen: boolean;
}

export default function NavItem({ label, href, icon, isOpen }: NavItemProps) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(href + "/");

  return (
    <Link href={href}>
      <div
        className={`flex items-center space-x-3 p-3 rounded-lg transition ${
          isActive
            ? "bg-blue-800 text-white"
            : "text-blue-100 hover:bg-blue-800 hover:text-white"
        }`}
      >
        {icon}
        {isOpen && <span className="font-medium">{label}</span>}
      </div>
    </Link>
  );
}
