import { useState } from "react";
import { accountService } from "@/services/api";
import { useCrudApi } from "@/hooks/useCrudApi";
import { DataTable, Column } from "@/components/DataTable";
import { FormModal, FormField } from "@/components/FormModal";
import { DeleteDialog } from "@/components/DeleteDialog";
import { PageHeader } from "@/components/PageHeader";

const fields: FormField[] = [
  { name: "accountNumber", label: "Account Number", required: true },
  { name: "userId", label: "User ID", required: true },
  { name: "balance", label: "Balance", type: "number" },
  { name: "accountType", label: "Account Type", type: "select", options: [
    { label: "Savings", value: "SAVINGS" },
    { label: "Checking", value: "CHECKING" },
    { label: "Business", value: "BUSINESS" },
  ]},
  { name: "accountStatus", label: "Status", type: "select", options: [
    { label: "Active", value: "ACTIVE" },
    { label: "Inactive", value: "INACTIVE" },
    { label: "Frozen", value: "FROZEN" },
  ]},
  { name: "bankId", label: "Bank ID", required: true },
];

export default function AccountsPage() {
  const { data, loading, saving, create, update, remove } = useCrudApi<any>(accountService, "Account");
  const [modal, setModal] = useState<{ open: boolean; item?: any }>({ open: false });
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  const columns: Column<any>[] = [
    { header: "Account #", accessor: "accountNumber" },
    { header: "User ID", accessor: "userId" },
    { header: "Balance", accessor: (r) => `$${Number(r.balance || 0).toFixed(2)}` },
    { header: "Type", accessor: "accountType" },
    { header: "Status", accessor: "accountStatus" },
  ];

  return (
    <div>
      <PageHeader title="Accounts" description="Manage accounts" onAdd={() => setModal({ open: true })} addLabel="Add Account" />
      <DataTable columns={columns} data={data} loading={loading} keyExtractor={(r) => r.accountId || r.accountNumber} onEdit={(r) => setModal({ open: true, item: r })} onDelete={(r) => setDeleteTarget(r)} />
      <FormModal open={modal.open} onClose={() => setModal({ open: false })} title={modal.item ? "Edit Account" : "Create Account"} fields={fields} initialData={modal.item} loading={saving} onSubmit={async (d) => { const ok = modal.item ? await update({ ...modal.item, ...d }) : await create(d); if (ok) setModal({ open: false }); }} />
      <DeleteDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={async () => { await remove(deleteTarget.accountId); setDeleteTarget(null); }} />
    </div>
  );
}
