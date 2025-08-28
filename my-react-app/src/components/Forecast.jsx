import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { CalendarDays, TrendingUp, Activity } from "lucide-react";

export default function Forecast() {
  const [forecastData] = useState([
    { month: "Jan", usage: 120, forecast: 150 },
    { month: "Feb", usage: 180, forecast: 200 },
    { month: "Mar", usage: 220, forecast: 250 },
    { month: "Apr", usage: 160, forecast: 210 },
    { month: "May", usage: 200, forecast: 230 },
    { month: "Jun", usage: 240, forecast: 260 },
  ]);

  const [downtimeRisk] = useState([
    { equipment: "EQX001", risk: 70 },
    { equipment: "EQX002", risk: 45 },
    { equipment: "EQX003", risk: 30 },
    { equipment: "EQX004", risk: 85 },
  ]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
        <TrendingUp className="text-green-600" /> Forecast & Predictions
      </h2>

      {/* Usage Forecast */}
      <Card className="mb-6 rounded-xl shadow-md">
        <CardContent className="p-4">
          <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
            <CalendarDays className="text-blue-600" /> Monthly Usage Forecast
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="usage"
                stroke="#8884d8"
                strokeWidth={2}
                name="Actual Usage"
              />
              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#82ca9d"
                strokeWidth={2}
                name="Forecasted Usage"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Downtime Risk */}
      <Card className="mb-6 rounded-xl shadow-md">
        <CardContent className="p-4">
          <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
            <Activity className="text-red-600" /> Downtime Risk Prediction (%)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={downtimeRisk}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="equipment" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="risk" fill="#f87171" name="Risk %" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
