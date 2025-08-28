import { Card, CardContent } from "../components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Truck,
  AlertTriangle,
  Activity,
  Clock,
  TrendingUp,
} from "lucide-react";

export default function DashboardPage() {
  // Sample data
  const assetUtilization = [
    { name: "Truck-1", usage: 80 },
    { name: "Truck-2", usage: 60 },
    { name: "Excavator-1", usage: 45 },
    { name: "Bulldozer-1", usage: 75 },
  ];

  const statusData = [
    { name: "Active", value: 8 },
    { name: "Under Maintenance", value: 2 },
    { name: "Idle", value: 5 },
  ];
  const COLORS = ["#4CAF50", "#FF9800", "#9E9E9E"];

  const alerts = [
    { id: 1, issue: "Fuel spike in Truck-2", severity: "High" },
    { id: 2, issue: "Excavator-1 overdue service", severity: "Medium" },
  ];

  return (
    <div className="p-6">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-6">📊 Smart Rental Dashboard</h1>

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card className="shadow-lg rounded-xl">
          <CardContent className="p-4 flex flex-col items-center">
            <Truck className="text-blue-600 w-8 h-8 mb-2" />
            <p className="text-lg font-semibold">15</p>
            <p className="text-gray-600">Total Assets</p>
          </CardContent>
        </Card>
        <Card className="shadow-lg rounded-xl">
          <CardContent className="p-4 flex flex-col items-center">
            <Activity className="text-green-600 w-8 h-8 mb-2" />
            <p className="text-lg font-semibold">8</p>
            <p className="text-gray-600">Active Now</p>
          </CardContent>
        </Card>
        <Card className="shadow-lg rounded-xl">
          <CardContent className="p-4 flex flex-col items-center">
            <Clock className="text-orange-600 w-8 h-8 mb-2" />
            <p className="text-lg font-semibold">320 hrs</p>
            <p className="text-gray-600">Avg. Usage</p>
          </CardContent>
        </Card>
        <Card className="shadow-lg rounded-xl">
          <CardContent className="p-4 flex flex-col items-center">
            <TrendingUp className="text-purple-600 w-8 h-8 mb-2" />
            <p className="text-lg font-semibold">92%</p>
            <p className="text-gray-600">Utilization Rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Asset Utilization (Bar Chart) */}
        <Card className="shadow-md rounded-xl">
          <CardContent className="p-4">
            <h2 className="text-xl font-semibold mb-3">Asset Utilization</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={assetUtilization}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="usage" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Asset Status (Pie Chart) */}
        <Card className="shadow-md rounded-xl">
          <CardContent className="p-4">
            <h2 className="text-xl font-semibold mb-3">Asset Status</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Alerts */}
      <Card className="shadow-md rounded-xl">
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
            <AlertTriangle className="text-red-600" /> Recent Alerts
          </h2>
          <ul className="divide-y">
            {alerts.map((a) => (
              <li key={a.id} className="py-2 flex justify-between">
                <span>{a.issue}</span>
                <span
                  className={`font-semibold ${
                    a.severity === "High"
                      ? "text-red-600"
                      : a.severity === "Medium"
                        ? "text-orange-600"
                        : "text-green-600"
                  }`}
                >
                  {a.severity}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
