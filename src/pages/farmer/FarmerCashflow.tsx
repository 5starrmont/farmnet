import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useParams, Link } from "react-router-dom";
import { useState } from "react";

type Entry = { id: number; type: "income" | "expense"; title: string; amount: number };

const fmt = (n?: number) => (typeof n === "number" ? `KES ${n.toLocaleString()}` : "—");

const FarmerCashflow = () => {
  const { investmentId } = useParams();
  const [entries, setEntries] = useState<Entry[]>([
    { id: 1, type: "income", title: "Sale to Nairobi Market", amount: 280000 },
    { id: 2, type: "income", title: "Sale to Nakuru Grocers", amount: 190000 },
    { id: 3, type: "expense", title: "Seeds & Seedlings", amount: 85000 },
    { id: 4, type: "expense", title: "Fertilizers", amount: 62000 },
    { id: 5, type: "expense", title: "Labor", amount: 112000 },
    { id: 6, type: "expense", title: "Irrigation & Utilities", amount: 54000 },
  ]);

  const [formType, setFormType] = useState<"income" | "expense">("income");
  const [formTitle, setFormTitle] = useState("");
  const [formAmount, setFormAmount] = useState("");

  const totalIncome = entries.filter(e => e.type === "income").reduce((s, e) => s + e.amount, 0);
  const totalExpenses = entries.filter(e => e.type === "expense").reduce((s, e) => s + e.amount, 0);
  const net = totalIncome - totalExpenses;

  const addEntry = () => {
    const amountNum = Number(formAmount);
    if (!formTitle.trim() || !amountNum || amountNum < 0) return;
    setEntries(prev => [
      { id: Date.now(), type: formType, title: formTitle.trim(), amount: amountNum },
      ...prev,
    ]);
    setFormTitle("");
    setFormAmount("");
  };

  const removeEntry = (id: number) => setEntries(prev => prev.filter(e => e.id !== id));

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold">Cashflow</h2>
          <Link to={`/farmer/manage/${investmentId}`} className="text-sm text-primary underline">Back to investment</Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle>Add Transaction</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid gap-2">
                <label className="text-sm text-muted-foreground">Type</label>
                <Select value={formType} onValueChange={(v) => setFormType(v as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="income">Income</SelectItem>
                    <SelectItem value="expense">Expense</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <label className="text-sm text-muted-foreground">Title</label>
                <Input value={formTitle} onChange={(e) => setFormTitle(e.target.value)} placeholder="e.g. Sale to wholesaler" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm text-muted-foreground">Amount (KES)</label>
                <Input value={formAmount} onChange={(e) => setFormAmount(e.target.value)} placeholder="e.g. 50000" inputMode="numeric" />
              </div>
              <Button className="w-full" onClick={addEntry}>Add</Button>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-3 text-sm">
                <span className="text-muted-foreground">Income: <span className="font-medium text-foreground">{fmt(totalIncome)}</span></span>
                <span className="text-muted-foreground">Expenses: <span className="font-medium text-foreground">{fmt(totalExpenses)}</span></span>
                <span className="text-muted-foreground">Net: <span className="font-medium text-foreground">{fmt(net)}</span></span>
              </div>
              <div className="space-y-2">
                {entries.map((e) => (
                  <div key={e.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 text-xs rounded ${e.type === "income" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{e.type}</span>
                      <span className="text-sm">{e.title}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium">{fmt(e.amount)}</span>
                      <Button size="sm" variant="outline" onClick={() => removeEntry(e.id)}>Remove</Button>
                    </div>
                  </div>
                ))}
                {entries.length === 0 && (
                  <div className="text-center text-sm text-muted-foreground py-8">No transactions yet.</div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FarmerCashflow;


