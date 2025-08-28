import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Select } from "../components/ui/select";

export default function UsageLogs() {
  const [search, setSearch] = useState("");
  const [filterSite, setFilterSite] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  // Example dataset (can be replaced with backend API data)
  const logs = [
    {
      equipmentId: "EQX001",
      siteId: "S001",
      operator: "OP123",
      hoursUsed: 5,
      idleHours: 2,
      fuelUsed: "15L",
      status: "active",
      timestamp: "2025-08-20 10:45 AM",
    },
    {
      equipmentId: "EQX002",
      siteId: "S003",
      operator: "OP456",
      hoursUsed: 8,
      idleHours: 1,
      fuelUsed: "20L",
      status: "maintenance",
      timestamp: "2025-08-22 3:15 PM",
    },
    {
      equipmentId: "EQX003",
      siteId: "S002",
      operator: "OP222",
      hoursUsed: 4,
      idleHours: 0,
      fuelUsed: "10L",
      status: "active",
      timestamp: "2025-08-25 5:30 PM",
    },
  ];

  // Filtering logic
  const filteredLogs = logs.filter((log) => {
    return (
      (search === "" ||
        log.equipmentId.toLowerCase().includes(search.toLowerCase()) ||
        log.operator.toLowerCase().includes(search.toLowerCase())) &&
      (filterSite === "" || log.siteId === filterSite) &&
      (filterStatus === "" || log.status === filterStatus)
    );
  });

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">📖 Usage Logs</h2>

      {/* Filters */}
      <Card className="p-4 mb-6 shadow-md rounded-2xl">
        <CardContent className="flex flex-col md:flex-row gap-4 items-center">
          <Input
            placeholder="Search by Equipment ID / Operator"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Site Filter */}
          <select
            className="border p-2 rounded-md"
            value={filterSite}
            onChange={(e) => setFilterSite(e.target.value)}
          >
            <option value="">All Sites</option>
            <option value="S001">S001</option>
            <option value="S002">S002</option>
            <option value="S003">S003</option>
          </select>

          {/* Status Filter */}
          <select
            className="border p-2 rounded-md"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="maintenance">Maintenance</option>
          </select>

          <Button
            variant="secondary"
            onClick={() => {
              setSearch("");
              setFilterSite("");
              setFilterStatus("");
            }}
          >
            Reset Filters
          </Button>
        </CardContent>
      </Card>

      {/* Logs Table */}
      <Card className="shadow-md rounded-2xl">
        <CardContent>
          {filteredLogs.length === 0 ? (
            <p className="text-gray-500">No usage logs found.</p>
          ) : (
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="p-2 border">Equipment ID</th>
                  <th className="p-2 border">Site ID</th>
                  <th className="p-2 border">Operator</th>
                  <th className="p-2 border">Hours Used</th>
                  <th className="p-2 border">Idle Hours</th>
                  <th className="p-2 border">Fuel Used</th>
                  <th className="p-2 border">Status</th>
                  <th className="p-2 border">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="p-2 border">{log.equipmentId}</td>
                    <td className="p-2 border">{log.siteId}</td>
                    <td className="p-2 border">{log.operator}</td>
                    <td className="p-2 border">{log.hoursUsed}</td>
                    <td className="p-2 border">{log.idleHours}</td>
                    <td className="p-2 border">{log.fuelUsed}</td>
                    <td
                      className={`p-2 border font-semibold ${
                        log.status === "active"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {log.status}
                    </td>
                    <td className="p-2 border text-gray-600">
                      {log.timestamp}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
