import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { TrendingUp, DollarSign } from "lucide-react";

const fmt = (n?: number) => (typeof n === "number" ? `KES ${n.toLocaleString()}` : "—");

const FarmerAnalytics = () => {
  const { data: inv } = useQuery({
    queryKey: ["farmer-investments-list"],
    queryFn: () => apiFetch<{ items: { id: number; name: string; target: number; raised: number; roi?: number }[] }>("/farmer/investments"),
  });

  const { data: exp } = useQuery({
    queryKey: ["farmer-expenses-summary"],
    queryFn: () => apiFetch<{ totals: { totalExpenses: number; quarter: number }; byCategory: { name: string; amount: number; percentage: number }[] }>("/farmer/expenses-summary"),
  });

  const totalRaised = (inv?.items || []).reduce((s, i) => s + (i.raised || 0), 0);
  const avgRoi = (inv?.items || []).length
    ? (inv!.items!.reduce((s, i) => s + (i.roi || 0), 0) / inv!.items!.length)
    : 0;

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Analytics</h2>
          <p className="text-muted-foreground mt-1">Overview of your funding and expenses</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Raised</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{fmt(totalRaised)}</div>
              <p className="text-xs text-muted-foreground mt-1">Across all investments</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Expenses</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{fmt(exp?.totals.totalExpenses)}</div>
              <p className="text-xs text-muted-foreground mt-1">All investments</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Average ROI</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgRoi.toFixed(1)}%</div>
              <p className="text-xs text-muted-foreground mt-1">Net profit over base</p>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Expense Breakdown</CardTitle>
            <CardDescription>By category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {(exp?.byCategory || []).map((c, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{c.name}</span>
                    <span className="text-sm font-semibold">{fmt(c.amount)}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${c.percentage}%` }} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{c.percentage}% of total</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default FarmerAnalytics;


