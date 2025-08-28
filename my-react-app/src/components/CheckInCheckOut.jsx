import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Loader2 } from "lucide-react";

export default function CheckInCheckOut() {
  const [equipmentId, setEquipmentId] = useState("");
  const [siteId, setSiteId] = useState("");
  const [operatorId, setOperatorId] = useState("");
  const [action, setAction] = useState(""); // check-in or check-out
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // Simulated backend database
  const [records, setRecords] = useState([]);

  const handleSubmit = () => {
    if (!equipmentId || !siteId) {
      setMessage("⚠️ Please enter Equipment ID and Site ID");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const record = {
        equipmentId,
        siteId,
        operatorId: operatorId || "N/A",
        timestamp: new Date().toLocaleString(),
        action,
      };

      setRecords((prev) => [record, ...prev]);

      setMessage(`✅ Equipment ${equipmentId} ${action} successful!`);
      setLoading(false);

      // Reset form
      setEquipmentId("");
      setSiteId("");
      setOperatorId("");
      setAction("");
    }, 1000);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">
        📦 Equipment Check-In / Check-Out
      </h2>

      <Card className="p-4 mb-6 shadow-md rounded-2xl">
        <CardContent className="space-y-4">
          <Input
            placeholder="Equipment ID (e.g., EQX001)"
            value={equipmentId}
            onChange={(e) => setEquipmentId(e.target.value)}
          />
          <Input
            placeholder="Site ID (e.g., S003)"
            value={siteId}
            onChange={(e) => setSiteId(e.target.value)}
          />
          <Input
            placeholder="Operator ID (optional)"
            value={operatorId}
            onChange={(e) => setOperatorId(e.target.value)}
          />

          <div className="flex space-x-4">
            <Button
              onClick={() => {
                setAction("checked-out");
                handleSubmit();
              }}
              disabled={loading}
            >
              {loading && action === "checked-out" ? (
                <Loader2 className="animate-spin w-4 h-4 mr-2" />
              ) : null}
              Check-Out
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setAction("checked-in");
                handleSubmit();
              }}
              disabled={loading}
            >
              {loading && action === "checked-in" ? (
                <Loader2 className="animate-spin w-4 h-4 mr-2" />
              ) : null}
              Check-In
            </Button>
          </div>

          {message && <p className="text-sm font-medium mt-2">{message}</p>}
        </CardContent>
      </Card>

      <h3 className="text-lg font-semibold mb-2">📋 Recent Transactions</h3>
      <Card className="shadow-md rounded-2xl">
        <CardContent>
          {records.length === 0 ? (
            <p className="text-gray-500">No transactions yet.</p>
          ) : (
            <ul className="space-y-2">
              {records.map((rec, idx) => (
                <li
                  key={idx}
                  className="p-3 border rounded-md bg-gray-50 flex justify-between items-center"
                >
                  <span>
                    <b>{rec.equipmentId}</b> {rec.action} at <b>{rec.siteId}</b>{" "}
                    by {rec.operatorId}
                  </span>
                  <span className="text-xs text-gray-500">{rec.timestamp}</span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
