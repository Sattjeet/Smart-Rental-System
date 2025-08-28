import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { AlertCircle, CheckCircle, Download, Filter } from "lucide-react";
import Alerts from "../components/Alerts";

export default function AlertsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Sample alert data (replace with backend fetch later)
  const alerts = [
    {
      id: 1,
      type: "Anomaly",
      message: "Truck-1 fuel usage spike",
      severity: "High",
      time: "2025-08-28 09:20",
      status: "Active",
    },
    {
      id: 2,
      type: "Maintenance",
      message: "Excavator-2 requires service",
      severity: "Medium",
      time: "2025-08-28 11:05",
      status: "Active",
    },
    {
      id: 3,
      type: "Usage",
      message: "Bulldozer-1 exceeded daily usage",
      severity: "Low",
      time: "2025-08-28 13:15",
      status: "Acknowledged",
    },
  ];

  const filteredAlerts = alerts.filter(
    (alert) =>
      alert.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleExport = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [
        "Type,Message,Severity,Time,Status",
        ...filteredAlerts.map(
          (a) => `${a.type},${a.message},${a.severity},${a.time},${a.status}`
        ),
      ].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "alerts.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="p-6">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <AlertCircle className="w-7 h-7 text-red-600" /> System Alerts
      </h1>

      {/* Filters + Export */}
      <Card className="shadow-md rounded-xl mb-6">
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full md:w-1/2">
            <Filter className="text-gray-600 w-5 h-5" />
            <Input
              placeholder="Search alerts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
          </div>
          <Button onClick={handleExport} className="flex items-center gap-2">
            <Download className="w-4 h-4" /> Export CSV
          </Button>
        </CardContent>
      </Card>

      {/* Alerts Table */}
      <Card className="shadow-md rounded-xl">
        <CardContent className="p-4">
          <Alerts alerts={filteredAlerts} />
        </CardContent>
      </Card>

      {/* Acknowledge Button (Bulk Action - Example) */}
      <div className="flex justify-end mt-4">
        <Button variant="outline" className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-600" /> Acknowledge All
        </Button>
      </div>
    </div>
  );
}
