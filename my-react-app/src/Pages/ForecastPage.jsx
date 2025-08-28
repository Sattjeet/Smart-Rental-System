import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Calendar, Download, LineChart } from "lucide-react";
import Forecast from "../components/Forecast";

export default function ForecastPage() {
  const [assetFilter, setAssetFilter] = useState("");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });

  // Example forecast data (to be replaced with API)
  const forecastData = [
    { asset: "Truck-1", date: "2025-08-29", usage: 80, predicted: 95 },
    { asset: "Truck-1", date: "2025-08-30", usage: 92, predicted: 110 },
    { asset: "Excavator-2", date: "2025-08-29", usage: 60, predicted: 75 },
    { asset: "Excavator-2", date: "2025-08-30", usage: 70, predicted: 85 },
  ];

  // Apply filters
  const filteredData = forecastData.filter((entry) => {
    const matchesAsset = assetFilter
      ? entry.asset.toLowerCase().includes(assetFilter.toLowerCase())
      : true;

    const matchesDate =
      (!dateRange.start || new Date(entry.date) >= new Date(dateRange.start)) &&
      (!dateRange.end || new Date(entry.date) <= new Date(dateRange.end));

    return matchesAsset && matchesDate;
  });

  // CSV Export
  const handleExport = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [
        "Asset,Date,Usage,Predicted",
        ...filteredData.map(
          (d) => `${d.asset},${d.date},${d.usage},${d.predicted}`
        ),
      ].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "forecast.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="p-6">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <LineChart className="w-7 h-7 text-blue-600" /> Forecast & Predictions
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
          <div className="flex items-center gap-3 w-full md:w-1/2">
            <Calendar className="text-gray-600 w-5 h-5" />
            <Input
              type="date"
              value={dateRange.start}
              onChange={(e) =>
                setDateRange({ ...dateRange, start: e.target.value })
              }
              className="w-full"
            />
            <span className="text-gray-500">to</span>
            <Input
              type="date"
              value={dateRange.end}
              onChange={(e) =>
                setDateRange({ ...dateRange, end: e.target.value })
              }
              className="w-full"
            />
          </div>
          <Button onClick={handleExport} className="flex items-center gap-2">
            <Download className="w-4 h-4" /> Export CSV
          </Button>
        </CardContent>
      </Card>

      {/* Forecast Chart/Table */}
      <Card className="shadow-md rounded-xl">
        <CardContent className="p-4">
          <Forecast data={filteredData} />
        </CardContent>
      </Card>
    </div>
  );
}
