import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Download, Filter } from "lucide-react";
import UsageLogs from "../components/UsageLogs";

export default function UsagePage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Sample usage logs (can be fetched from backend)
  const logs = [
    {
      id: 1,
      asset: "Truck-1",
      action: "Checked Out",
      user: "John",
      time: "2025-08-28 09:30",
    },
    {
      id: 2,
      asset: "Excavator-2",
      action: "Checked In",
      user: "Alice",
      time: "2025-08-28 10:15",
    },
    {
      id: 3,
      asset: "Bulldozer-1",
      action: "Checked Out",
      user: "David",
      time: "2025-08-28 11:00",
    },
    {
      id: 4,
      asset: "Loader-3",
      action: "Checked In",
      user: "Emma",
      time: "2025-08-28 12:20",
    },
  ];

  const filteredLogs = logs.filter(
    (log) =>
      log.asset.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleExport = () => {
    // Simulated CSV export (later you can connect backend/download)
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [
        "Asset,Action,User,Time",
        ...filteredLogs.map(
          (l) => `${l.asset},${l.action},${l.user},${l.time}`
        ),
      ].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "usage_logs.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="p-6">
      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-6">📊 Usage Logs & Reports</h1>

      {/* Controls */}
      <Card className="shadow-md rounded-xl mb-6">
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full md:w-1/2">
            <Filter className="text-gray-600 w-5 h-5" />
            <Input
              placeholder="Search by asset or user..."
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

      {/* Logs Section */}
      <Card className="shadow-md rounded-xl">
        <CardContent className="p-4">
          <UsageLogs logs={filteredLogs} />
        </CardContent>
      </Card>
    </div>
  );
}
