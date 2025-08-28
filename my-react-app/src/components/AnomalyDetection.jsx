import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from "recharts";
import { AlertTriangle, Activity } from "lucide-react";

export default function AnomalyDetection() {
  // Example time-series data (fuel usage trend)
  const [usageData] = useState([
    { time: "08:00", fuel: 30 },
    { time: "09:00", fuel: 35 },
    { time: "10:00", fuel: 33 },
    { time: "11:00", fuel: 80, anomaly: true }, // anomaly
    { time: "12:00", fuel: 40 },
    { time: "13:00", fuel: 42 },
    { time: "14:00", fuel: 39 },
    { time: "15:00", fuel: 85, anomaly: true }, // anomaly
  ]);

  // Example anomaly logs
  const [anomalies] = useState([
    {
      id: 1,
      equipment: "EQX001",
      issue: "Fuel spike detected",
      time: "11:00 AM",
      severity: "High",
    },
    {
      id: 2,
      equipment: "EQX003",
      issue: "Unexpected downtime",
      time: "03:15 PM",
      severity: "Medium",
    },
  ]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
        <AlertTriangle className="text-red-600" /> Anomaly Detection
      </h2>

      {/* Chart for anomalies */}
      <Card className="mb-6 rounded-xl shadow-md">
        <CardContent className="p-4">
          <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
            <Activity className="text-blue-600" /> Fuel Usage Pattern with
            Anomalies
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="fuel"
                stroke="#8884d8"
                strokeWidth={2}
              />
              {usageData
                .filter((d) => d.anomaly)
                .map((d, i) => (
                  <ReferenceDot
                    key={i}
                    x={d.time}
                    y={d.fuel}
                    r={6}
                    fill="red"
                    stroke="black"
                    label={{ value: "⚠", position: "top" }}
                  />
                ))}
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Anomaly Logs Table */}
      <Card className="rounded-xl shadow-md">
        <CardContent className="p-4">
          <h3 className="text-xl font-semibold mb-3">Anomaly Logs</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border border-gray-200 rounded-lg">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border">ID</th>
                  <th className="p-2 border">Equipment</th>
                  <th className="p-2 border">Issue</th>
                  <th className="p-2 border">Time</th>
                  <th className="p-2 border">Severity</th>
                </tr>
              </thead>
              <tbody>
                {anomalies.map((a) => (
                  <tr key={a.id} className="hover:bg-gray-50">
                    <td className="p-2 border">{a.id}</td>
                    <td className="p-2 border">{a.equipment}</td>
                    <td className="p-2 border">{a.issue}</td>
                    <td className="p-2 border">{a.time}</td>
                    <td
                      className={`p-2 border font-semibold ${
                        a.severity === "High"
                          ? "text-red-600"
                          : a.severity === "Medium"
                            ? "text-orange-500"
                            : "text-green-600"
                      }`}
                    >
                      {a.severity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
