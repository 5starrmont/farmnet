import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";

const fmt = (n?: number) => (typeof n === "number" ? `KES ${n.toLocaleString()}` : "—");

const FarmerCredit = () => {
  const { data } = useQuery({
    queryKey: ["farmer-credit"],
    queryFn: () => apiFetch<{ score: number; band: string; factors: { verified: boolean; roiPercent: number; income: number; expenses: number; expenseRatio: number } }>("/farmer/credit-score"),
  });

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Credit Scoring</h2>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{data?.score ?? "—"}</div>
              <p className="text-sm text-muted-foreground">{data?.band}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <div className="flex justify-between"><span>ROI</span><span className="font-medium">{data ? `${data.factors.roiPercent}%` : "—"}</span></div>
              <div className="flex justify-between"><span>Total Income</span><span className="font-medium">{fmt(data?.factors.income)}</span></div>
              <div className="flex justify-between"><span>Total Expenses</span><span className="font-medium">{fmt(data?.factors.expenses)}</span></div>
              <div className="flex justify-between"><span>Expense Ratio</span><span className="font-medium">{data ? `${(data.factors.expenseRatio * 100).toFixed(0)}%` : "—"}</span></div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Verification</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <div className="flex justify-between"><span>eKYC Status</span><span className="font-medium">{data?.factors.verified ? "Verified" : "Not Verified"}</span></div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FarmerCredit;


