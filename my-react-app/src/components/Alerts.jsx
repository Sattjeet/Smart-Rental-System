import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Bell, AlertTriangle, Wrench, Fuel, ShieldAlert } from "lucide-react";

export default function Alerts() {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: "maintenance",
      equipmentId: "EQX001",
      message: "Scheduled maintenance overdue by 5 days",
      severity: "high",
      timestamp: "2025-08-25 11:00 AM",
    },
    {
      id: 2,
      type: "fuel",
      equipmentId: "EQX003",
      message: "Fuel level critically low (5%)",
      severity: "medium",
      timestamp: "2025-08-26 02:30 PM",
    },
    {
      id: 3,
      type: "breakdown",
      equipmentId: "EQX002",
      message: "Unexpected breakdown reported at Site S002",
      severity: "critical",
      timestamp: "2025-08-26 05:45 PM",
    },
    {
      id: 4,
      type: "unauthorized",
      equipmentId: "EQX004",
      message: "Unauthorized usage detected outside working hours",
      severity: "high",
      timestamp: "2025-08-27 01:15 AM",
    },
  ]);

  const clearAlerts = () => setAlerts([]);

  const getIcon = (type) => {
    switch (type) {
      case "maintenance":
        return <Wrench className="text-blue-500" />;
      case "fuel":
        return <Fuel className="text-yellow-500" />;
      case "breakdown":
        return <AlertTriangle className="text-red-600" />;
      case "unauthorized":
        return <ShieldAlert className="text-purple-600" />;
      default:
        return <Bell className="text-gray-500" />;
    }
  };

  const severityColor = {
    critical: "bg-red-100 border-red-500 text-red-700",
    high: "bg-orange-100 border-orange-500 text-orange-700",
    medium: "bg-yellow-100 border-yellow-500 text-yellow-700",
    low: "bg-green-100 border-green-500 text-green-700",
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
        <Bell className="text-red-500" /> Alerts & Notifications
      </h2>

      {/* Clear Button */}
      <div className="flex justify-end mb-4">
        <Button
          variant="destructive"
          onClick={clearAlerts}
          disabled={alerts.length === 0}
        >
          Clear All
        </Button>
      </div>

      {/* Alerts List */}
      {alerts.length === 0 ? (
        <p className="text-gray-500 text-center">✅ No active alerts</p>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <Card
              key={alert.id}
              className={`border-l-4 shadow-sm ${severityColor[alert.severity]} rounded-xl`}
            >
              <CardContent className="flex items-start gap-4 p-4">
                <div className="text-2xl">{getIcon(alert.type)}</div>
                <div>
                  <p className="font-semibold">
                    Equipment{" "}
                    <span className="text-blue-700">{alert.equipmentId}</span>
                  </p>
                  <p className="text-sm">{alert.message}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    {alert.timestamp}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
