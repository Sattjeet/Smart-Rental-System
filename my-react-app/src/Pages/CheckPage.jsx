import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import CheckInCheckOut from "../components/CheckInCheckOut";
import { Search } from "lucide-react";

export default function CheckPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Sample assets
  const assets = [
    { id: 1, name: "Truck-1", status: "Checked Out" },
    { id: 2, name: "Excavator-2", status: "Available" },
    { id: 3, name: "Bulldozer-1", status: "Checked Out" },
    { id: 4, name: "Loader-3", status: "Available" },
  ];

  const filteredAssets = assets.filter((a) =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-6">✅ Asset Check-In / Check-Out</h1>

      {/* Search Bar */}
      <Card className="shadow-md rounded-xl mb-6">
        <CardContent className="p-4 flex items-center gap-3">
          <Search className="text-gray-600 w-5 h-5" />
          <Input
            placeholder="Search asset by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
          />
        </CardContent>
      </Card>

      {/* Asset List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredAssets.map((asset) => (
          <Card key={asset.id} className="shadow-md rounded-xl">
            <CardContent className="p-4 flex flex-col gap-4">
              <h2 className="text-xl font-semibold">{asset.name}</h2>
              <p
                className={`text-sm font-semibold ${
                  asset.status === "Checked Out"
                    ? "text-red-600"
                    : "text-green-600"
                }`}
              >
                Status: {asset.status}
              </p>

              {/* Reusable CheckInCheckOut component */}
              <CheckInCheckOut
                assetName={asset.name}
                currentStatus={asset.status}
              />

              {/* Quick Action Buttons */}
              <div className="flex gap-3">
                <Button variant="outline">View Logs</Button>
                <Button>Schedule Maintenance</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
