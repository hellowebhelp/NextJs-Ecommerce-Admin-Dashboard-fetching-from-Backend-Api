interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  change?: string;
}

export default function StatCard({
  title,
  value,
  icon,
  color,
  change,
}: StatCardProps) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
          {change && (
            <p className={`text-sm mt-2 ${change.includes("+") ? "text-green-600" : "text-red-600"}`}>
              {change}
            </p>
          )}
        </div>
        <div className={`${color} p-4 rounded-lg text-white`}>{icon}</div>
      </div>
    </div>
  );
}
