import { useState } from "react";
import { bankService } from "@/services/api";
import { useCrudApi } from "@/hooks/useCrudApi";
import { DataTable, Column } from "@/components/DataTable";
import { FormModal, FormField } from "@/components/FormModal";
import { DeleteDialog } from "@/components/DeleteDialog";
import { PageHeader } from "@/components/PageHeader";

const fields: FormField[] = [
  { name: "bankName", label: "Bank Name", required: true },
  { name: "bankCode", label: "Bank Code", required: true },
  { name: "branchName", label: "Branch Name" },
  { name: "branchCode", label: "Branch Code" },
  { name: "accountNumber", label: "Account Number" },
  { name: "address", label: "Address" },
  { name: "email", label: "Email", type: "email" },
  { name: "phoneNumber", label: "Phone Number" },
];

export default function BanksPage() {
  const { data, loading, saving, create, update, remove } = useCrudApi<any>(bankService, "Bank");
  const [modal, setModal] = useState<{ open: boolean; item?: any }>({ open: false });
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  const columns: Column<any>[] = [
    { header: "Bank Name", accessor: "bankName" },
    { header: "Bank Code", accessor: "bankCode" },
    { header: "Branch", accessor: "branchName" },
    { header: "Email", accessor: "email" },
    { header: "Phone", accessor: "phoneNumber" },
  ];

  return (
    <div>
      <PageHeader title="Banks" description="Manage banks" onAdd={() => setModal({ open: true })} addLabel="Add Bank" />
      <DataTable columns={columns} data={data} loading={loading} keyExtractor={(r) => r.bankId || r.bankCode} onEdit={(r) => setModal({ open: true, item: r })} onDelete={(r) => setDeleteTarget(r)} />
      <FormModal open={modal.open} onClose={() => setModal({ open: false })} title={modal.item ? "Edit Bank" : "Create Bank"} fields={fields} initialData={modal.item} loading={saving} onSubmit={async (d) => { const ok = modal.item ? await update({ ...modal.item, ...d }) : await create(d); if (ok) setModal({ open: false }); }} />
      <DeleteDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={async () => { await remove(deleteTarget.bankId); setDeleteTarget(null); }} />
    </div>
  );
}
