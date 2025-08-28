import { useState, useEffect } from "react";
import { Card, CardContent } from "../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2 } from "lucide-react";

// Example mocked data (you’ll later fetch from backend or IoT simulator)
const sampleData = [
  {
    equipmentId: "EQX001",
    type: "Excavator",
    siteId: "S003",
    checkOutDate: "2025-04-01",
    checkInDate: "2025-04-16",
    engineHours: 1.5,
    idleHours: 10,
    operatingDays: 15,
    lastOperator: "OP101",
  },
  {
    equipmentId: "EQX002",
    type: "Crane",
    siteId: null,
    checkOutDate: "2025-03-30",
    checkInDate: null,
    engineHours: 0,
    idleHours: 0,
    operatingDays: 12,
    lastOperator: null,
  },
  {
    equipmentId: "EQX003",
    type: "Bulldozer",
    siteId: "S004",
    checkOutDate: "2025-04-01",
    checkInDate: "2025-04-20",
    engineHours: 7.5,
    idleHours: 0.5,
    operatingDays: 25,
    lastOperator: "OP203",
  },
];

export default function AssetDashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setData(sampleData);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">📊 Asset Dashboard</h2>

      {loading ? (
        <div className="flex justify-center items-center h-40">
          <Loader2 className="animate-spin w-8 h-8 text-gray-600" />
        </div>
      ) : (
        <Card className="shadow-lg rounded-2xl">
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Site</TableHead>
                  <TableHead>Check-Out</TableHead>
                  <TableHead>Check-In</TableHead>
                  <TableHead>Engine Hours/Day</TableHead>
                  <TableHead>Idle Hours/Day</TableHead>
                  <TableHead>Operating Days</TableHead>
                  <TableHead>Last Operator</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((eq) => (
                  <TableRow key={eq.equipmentId}>
                    <TableCell>{eq.equipmentId}</TableCell>
                    <TableCell>{eq.type}</TableCell>
                    <TableCell>{eq.siteId || "Unassigned"}</TableCell>
                    <TableCell>{eq.checkOutDate || "—"}</TableCell>
                    <TableCell>{eq.checkInDate || "—"}</TableCell>
                    <TableCell>{eq.engineHours}</TableCell>
                    <TableCell>{eq.idleHours}</TableCell>
                    <TableCell>{eq.operatingDays}</TableCell>
                    <TableCell>{eq.lastOperator || "—"}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          eq.checkInDate
                            ? "bg-green-200 text-green-800"
                            : "bg-yellow-200 text-yellow-800"
                        }`}
                      >
                        {eq.checkInDate ? "Available" : "Rented"}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
