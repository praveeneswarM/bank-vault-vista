import { useState } from "react";
import { invoiceService } from "@/services/api";
import { useCrudApi } from "@/hooks/useCrudApi";
import { DataTable, Column } from "@/components/DataTable";
import { FormModal, FormField } from "@/components/FormModal";
import { DeleteDialog } from "@/components/DeleteDialog";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";

const fields: FormField[] = [
  { name: "invoiceNumber", label: "Invoice Number", required: true },
  { name: "userId", label: "User ID", required: true },
  { name: "amount", label: "Amount", type: "number", required: true },
  { name: "invoiceDate", label: "Invoice Date", type: "date" },
  { name: "dueDate", label: "Due Date", type: "date" },
  { name: "paymentStatus", label: "Payment Status", type: "select", options: [
    { label: "Pending", value: "PENDING" },
    { label: "Paid", value: "PAID" },
    { label: "Overdue", value: "OVERDUE" },
    { label: "Cancelled", value: "CANCELLED" },
  ]},
];

function StatusBadge({ status }: { status: string }) {
  const variant = status === "PAID" ? "default" : status === "OVERDUE" ? "destructive" : "secondary";
  return <Badge variant={variant}>{status}</Badge>;
}

export default function InvoicesPage() {
  const { data, loading, saving, create, update, remove } = useCrudApi<any>(invoiceService, "Invoice");
  const [modal, setModal] = useState<{ open: boolean; item?: any }>({ open: false });
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  const columns: Column<any>[] = [
    { header: "Invoice #", accessor: "invoiceNumber" },
    { header: "User ID", accessor: "userId" },
    { header: "Amount", accessor: (r) => `$${Number(r.amount || 0).toFixed(2)}` },
    { header: "Due Date", accessor: "dueDate" },
    { header: "Status", accessor: (r) => <StatusBadge status={r.paymentStatus || "PENDING"} /> },
  ];

  return (
    <div>
      <PageHeader title="Invoices" description="Manage invoices" onAdd={() => setModal({ open: true })} addLabel="Add Invoice" />
      <DataTable columns={columns} data={data} loading={loading} keyExtractor={(r) => r.invoiceId || r.invoiceNumber} onEdit={(r) => setModal({ open: true, item: r })} onDelete={(r) => setDeleteTarget(r)} />
      <FormModal open={modal.open} onClose={() => setModal({ open: false })} title={modal.item ? "Edit Invoice" : "Create Invoice"} fields={fields} initialData={modal.item} loading={saving} onSubmit={async (d) => { const ok = modal.item ? await update({ ...modal.item, ...d }) : await create(d); if (ok) setModal({ open: false }); }} />
      <DeleteDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={async () => { await remove(deleteTarget.invoiceId); setDeleteTarget(null); }} />
    </div>
  );
}
