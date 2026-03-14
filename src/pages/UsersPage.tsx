import { useState } from "react";
import { userService } from "@/services/api";
import { useCrudApi } from "@/hooks/useCrudApi";
import { DataTable, Column } from "@/components/DataTable";
import { FormModal, FormField } from "@/components/FormModal";
import { DeleteDialog } from "@/components/DeleteDialog";
import { PageHeader } from "@/components/PageHeader";

const fields: FormField[] = [
  { name: "username", label: "Username", required: true },
  { name: "password", label: "Password", type: "password", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "firstName", label: "First Name", required: true },
  { name: "lastName", label: "Last Name", required: true },
  { name: "phoneNumber", label: "Phone Number" },
  { name: "birthDate", label: "Birth Date", type: "date" },
  { name: "gender", label: "Gender", type: "select", options: [
    { label: "Male", value: "MALE" },
    { label: "Female", value: "FEMALE" },
    { label: "Other", value: "OTHER" },
  ]},
];

export default function UsersPage() {
  const { data, loading, saving, create, update, remove } = useCrudApi<any>(userService, "User");
  const [modal, setModal] = useState<{ open: boolean; item?: any }>({ open: false });
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  const columns: Column<any>[] = [
    { header: "Username", accessor: "username" },
    { header: "Email", accessor: "email" },
    { header: "Name", accessor: (r) => `${r.firstName || ""} ${r.lastName || ""}`.trim() },
    { header: "Phone", accessor: "phoneNumber" },
    { header: "Gender", accessor: "gender" },
  ];

  return (
    <div>
      <PageHeader title="Users" description="Manage system users" onAdd={() => setModal({ open: true })} addLabel="Add User" />
      <DataTable
        columns={columns}
        data={data}
        loading={loading}
        keyExtractor={(r) => r.userId || r.username}
        onEdit={(r) => setModal({ open: true, item: r })}
        onDelete={(r) => setDeleteTarget(r)}
      />
      <FormModal
        open={modal.open}
        onClose={() => setModal({ open: false })}
        title={modal.item ? "Edit User" : "Create User"}
        fields={fields}
        initialData={modal.item}
        loading={saving}
        onSubmit={async (d) => {
          const ok = modal.item ? await update({ ...modal.item, ...d }) : await create(d);
          if (ok) setModal({ open: false });
        }}
      />
      <DeleteDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={async () => {
          await remove(deleteTarget.userId);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
