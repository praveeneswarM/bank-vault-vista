import { useState } from "react";
import { creditCardService } from "@/services/api";
import { useCrudApi } from "@/hooks/useCrudApi";
import { DataTable, Column } from "@/components/DataTable";
import { FormModal, FormField } from "@/components/FormModal";
import { DeleteDialog } from "@/components/DeleteDialog";
import { PageHeader } from "@/components/PageHeader";

const fields: FormField[] = [
  { name: "cardNumber", label: "Card Number", required: true },
  { name: "userId", label: "User ID", required: true },
  { name: "expirationDate", label: "Expiration Date", type: "date", required: true },
  { name: "cvv", label: "CVV", required: true },
  { name: "creditLimit", label: "Credit Limit", type: "number" },
  { name: "debtAmount", label: "Debt Amount", type: "number" },
  { name: "bankId", label: "Bank ID", required: true },
];

export default function CreditCardsPage() {
  const { data, loading, saving, create, update, remove } = useCrudApi<any>(creditCardService, "Credit Card");
  const [modal, setModal] = useState<{ open: boolean; item?: any }>({ open: false });
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  const columns: Column<any>[] = [
    { header: "Card Number", accessor: (r) => `****${String(r.cardNumber || "").slice(-4)}` },
    { header: "User ID", accessor: "userId" },
    { header: "Expiration", accessor: "expirationDate" },
    { header: "Limit", accessor: (r) => `$${Number(r.creditLimit || 0).toFixed(2)}` },
    { header: "Debt", accessor: (r) => `$${Number(r.debtAmount || 0).toFixed(2)}` },
  ];

  return (
    <div>
      <PageHeader title="Credit Cards" description="Manage credit cards" onAdd={() => setModal({ open: true })} addLabel="Add Card" />
      <DataTable columns={columns} data={data} loading={loading} keyExtractor={(r) => r.creditCardId || r.cardNumber} onEdit={(r) => setModal({ open: true, item: r })} onDelete={(r) => setDeleteTarget(r)} />
      <FormModal open={modal.open} onClose={() => setModal({ open: false })} title={modal.item ? "Edit Credit Card" : "Create Credit Card"} fields={fields} initialData={modal.item} loading={saving} onSubmit={async (d) => { const ok = modal.item ? await update({ ...modal.item, ...d }) : await create(d); if (ok) setModal({ open: false }); }} />
      <DeleteDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={async () => { await remove(deleteTarget.creditCardId); setDeleteTarget(null); }} />
    </div>
  );
}
