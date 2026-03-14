import { useEffect, useState } from "react";
import { Users, Building2, Wallet, CreditCard, FileText } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { DataTable, Column } from "@/components/DataTable";
import { userService, bankService, accountService, creditCardService, invoiceService } from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const COLORS = ["hsl(221,83%,53%)", "hsl(142,71%,45%)", "hsl(38,92%,50%)", "hsl(0,84%,60%)", "hsl(199,89%,48%)"];

export default function DashboardPage() {
  const [stats, setStats] = useState({ users: 0, banks: 0, accounts: 0, creditCards: 0, invoices: 0 });
  const [recentUsers, setRecentUsers] = useState<any[]>([]);
  const [recentInvoices, setRecentInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [u, b, a, c, i] = await Promise.allSettled([
          userService.getAll(),
          bankService.getAll(),
          accountService.getAll(),
          creditCardService.getAll(),
          invoiceService.getAll(),
        ]);
        const users = u.status === "fulfilled" ? (Array.isArray(u.value.data) ? u.value.data : []) : [];
        const banks = b.status === "fulfilled" ? (Array.isArray(b.value.data) ? b.value.data : []) : [];
        const accounts = a.status === "fulfilled" ? (Array.isArray(a.value.data) ? a.value.data : []) : [];
        const cards = c.status === "fulfilled" ? (Array.isArray(c.value.data) ? c.value.data : []) : [];
        const invoices = i.status === "fulfilled" ? (Array.isArray(i.value.data) ? i.value.data : []) : [];

        setStats({
          users: users.length,
          banks: banks.length,
          accounts: accounts.length,
          creditCards: cards.length,
          invoices: invoices.length,
        });
        setRecentUsers(users.slice(-5).reverse());
        setRecentInvoices(invoices.slice(-5).reverse());
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <LoadingSpinner />;

  const chartData = [
    { name: "Users", count: stats.users },
    { name: "Banks", count: stats.banks },
    { name: "Accounts", count: stats.accounts },
    { name: "Cards", count: stats.creditCards },
    { name: "Invoices", count: stats.invoices },
  ];

  const userCols: Column<any>[] = [
    { header: "Username", accessor: "username" },
    { header: "Email", accessor: "email" },
    { header: "Name", accessor: (r) => `${r.firstName || ""} ${r.lastName || ""}`.trim() },
  ];

  const invoiceCols: Column<any>[] = [
    { header: "Invoice #", accessor: "invoiceNumber" },
    { header: "Amount", accessor: (r) => `$${Number(r.amount || 0).toFixed(2)}` },
    { header: "Status", accessor: "paymentStatus" },
    { header: "Due Date", accessor: "dueDate" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard title="Total Users" value={stats.users} icon={Users} />
        <StatCard title="Total Banks" value={stats.banks} icon={Building2} />
        <StatCard title="Total Accounts" value={stats.accounts} icon={Wallet} />
        <StatCard title="Credit Cards" value={stats.creditCards} icon={CreditCard} />
        <StatCard title="Invoices" value={stats.invoices} icon={FileText} />
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Overview</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis fontSize={12} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Distribution</CardTitle></CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={chartData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Recent Users</CardTitle></CardHeader>
          <CardContent className="p-0">
            <DataTable columns={userCols} data={recentUsers} keyExtractor={(r) => r.userId || r.username || Math.random()} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Recent Invoices</CardTitle></CardHeader>
          <CardContent className="p-0">
            <DataTable columns={invoiceCols} data={recentInvoices} keyExtractor={(r) => r.invoiceId || r.invoiceNumber || Math.random()} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
