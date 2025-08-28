import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { AlertTriangle, Download, Filter } from "lucide-react";
import AnomalyDetection from "../components/AnomalyDetection";

export default function AnomaliesPage() {
  const [assetFilter, setAssetFilter] = useState("");
  const [severityFilter, setSeverityFilter] = useState("");

  // Example anomaly data (replace with API later)
  const anomalyData = [
    {
      asset: "Truck-1",
      timestamp: "2025-08-27 14:00",
      type: "Overheating",
      severity: "High",
    },
    {
      asset: "Excavator-2",
      timestamp: "2025-08-27 15:20",
      type: "Excessive Vibration",
      severity: "Medium",
    },
    {
      asset: "Truck-2",
      timestamp: "2025-08-28 09:30",
      type: "Unexpected Idle",
      severity: "Low",
    },
    {
      asset: "Drill-5",
      timestamp: "2025-08-28 10:45",
      type: "Fuel Leak",
      severity: "Critical",
    },
  ];

  // Apply filters
  const filteredData = anomalyData.filter((entry) => {
    const matchesAsset = assetFilter
      ? entry.asset.toLowerCase().includes(assetFilter.toLowerCase())
      : true;

    const matchesSeverity = severityFilter
      ? entry.severity.toLowerCase() === severityFilter.toLowerCase()
      : true;

    return matchesAsset && matchesSeverity;
  });

  // CSV Export
  const handleExport = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [
        "Asset,Timestamp,Type,Severity",
        ...filteredData.map(
          (d) => `${d.asset},${d.timestamp},${d.type},${d.severity}`
        ),
      ].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "anomalies.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="p-6">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <AlertTriangle className="w-7 h-7 text-red-600" /> Anomaly Detection
      </h1>

      {/* Filters */}
      <Card className="shadow-md rounded-xl mb-6">
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <Input
            placeholder="Filter by asset name..."
            value={assetFilter}
            onChange={(e) => setAssetFilter(e.target.value)}
            className="w-full md:w-1/3"
          />
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="border rounded-lg px-3 py-2 w-full md:w-1/4"
          >
            <option value="">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <Button onClick={handleExport} className="flex items-center gap-2">
            <Download className="w-4 h-4" /> Export CSV
          </Button>
        </CardContent>
      </Card>

      {/* Anomalies Table/Chart */}
      <Card className="shadow-md rounded-xl">
        <CardContent className="p-4">
          <AnomalyDetection data={filteredData} />
        </CardContent>
      </Card>
    </div>
  );
}
