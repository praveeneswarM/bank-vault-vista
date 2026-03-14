import { useEffect, useState } from "react";
import { logService } from "@/services/api";
import { DataTable, Column } from "@/components/DataTable";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function LogsPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await logService.getAll();
        setLogs(Array.isArray(res.data) ? res.data : []);
      } catch {
        toast.error("Failed to load logs");
        setLogs([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const columns: Column<any>[] = [
    { header: "Service", accessor: "serviceName" },
    { header: "Operation", accessor: "operationType" },
    { header: "Type", accessor: (r) => {
      const t = r.logType || "";
      const variant = t === "ERROR" ? "destructive" : t === "WARN" ? "secondary" : "default";
      return <Badge variant={variant}>{t}</Badge>;
    }},
    { header: "Message", accessor: "message", className: "max-w-[300px] truncate" },
    { header: "Path", accessor: "requestPath" },
    { header: "Timestamp", accessor: "timestamp" },
  ];

  return (
    <div>
      <PageHeader title="System Logs" description="View system activity logs" />
      <DataTable columns={columns} data={logs} loading={loading} keyExtractor={(r) => r.logId || Math.random().toString()} />
    </div>
  );
}
